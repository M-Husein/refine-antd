import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useSyncExternalStore,
} from "react";
import type { Editor as TiptapEditor } from "@tiptap/core";

export interface EditorContextValue {
  editor: TiptapEditor | null;
}

export const EditorContext = createContext<EditorContextValue>(
  { editor: null },
);

/**
 * Used by editor controls (Bold, Italic, Link, ...) and by any consumer
 * component placed inside <Editor>. Controls are NOT a toolbar
 * (RULE 4/5) — consumers decide layout, this context just gives whatever
 * they render access to the live editor instance.
 */
export const useRichTextEditor = (): TiptapEditor | null =>
  useContext(EditorContext).editor;

/**
 * Subscribes to editor transactions/updates and derives a small slice of
 * state for a control. Tiptap v3's `useEditor` does not re-render on every
 * transaction by default, so controls that read `editor.isActive()` /
 * `editor.can()` must go through this hook or their active/disabled state
 * would be frozen at the initial render.
 *
 * Deliberately not built on Tiptap's `useEditorState`: its internal
 * snapshot caches the editor it was first created with, and since the
 * editor can start as `null` (or swap instances on remount), controls
 * stayed stuck on the selector result for that first snapshot until the
 * next transaction.
 */
export const useRichTextEditorState = <T,>(
  selector: (editor: TiptapEditor | null) => T,
): T => {
  const editor = useRichTextEditor();
  const versionRef = useRef(0);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!editor || editor.isDestroyed) return () => {};
      const handleChange = () => {
        versionRef.current += 1;
        onStoreChange();
      };
      editor.on("transaction", handleChange);
      editor.on("update", handleChange);
      return () => {
        editor.off("transaction", handleChange);
        editor.off("update", handleChange);
      };
    },
    [editor],
  );

  useSyncExternalStore(
    subscribe,
    () => versionRef.current,
    () => 0,
  );

  return selector(editor);
};
