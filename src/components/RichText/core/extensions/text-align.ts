/**
 * Text alignment for text blocks (`paragraph`, `heading`).
 *
 * Implemented here instead of using `@tiptap/extension-text-align` because
 * that extension renders alignment as a plain `{ style: ... }` attribute,
 * which ProseMirror's static HTML serializer (`generateHTML`, used by
 * `jsonToHtml` and the Markdown fallback) silently drops on zeed-dom. Using
 * `styleAttrs` (uppercase `STYLE`) keeps `text-align` in exported HTML —
 * the same workaround the Image and Embed extensions use.
 */

import { Extension } from "@tiptap/core";
import { styleAttrs } from "@/components/RichText/core/content/style-attr";

export const TEXT_ALIGNMENTS = ["left", "center", "right", "justify"] as const;

export type TextAlignValue = (typeof TEXT_ALIGNMENTS)[number];

export const isTextAlignValue = (value: unknown): value is TextAlignValue =>
  typeof value === "string" && (TEXT_ALIGNMENTS as readonly string[]).includes(value);

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    textAlign: {
      /** Sets `textAlign` on every selected paragraph/heading. */
      setTextAlign: (alignment: TextAlignValue) => ReturnType;
      /** Resets selected paragraph/heading alignment back to the default (left). */
      unsetTextAlign: () => ReturnType;
      /** Toggles an alignment off when it is already active. */
      toggleTextAlign: (alignment: TextAlignValue) => ReturnType;
    };
  }
}

export interface TextAlignOptions {
  /** Node types that receive the `textAlign` attribute. */
  types: string[];
  /** Alignments accepted from commands and parsed HTML. */
  alignments: readonly TextAlignValue[];
}

const isAllowed = (
  value: unknown,
  allowed: readonly TextAlignValue[],
): value is TextAlignValue =>
  isTextAlignValue(value) && allowed.includes(value);

export const TextAlign = Extension.create<TextAlignOptions>({
  name: "textAlign",

  addOptions() {
    return {
      types: ["heading", "paragraph"],
      alignments: TEXT_ALIGNMENTS,
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          textAlign: {
            default: null,
            parseHTML: (element) => {
              const alignment = element.style.textAlign;
              return isAllowed(alignment, this.options.alignments) ? alignment : null;
            },
            renderHTML: (attributes) => {
              const alignment = attributes.textAlign;
              if (!isAllowed(alignment, this.options.alignments)) return {};
              return styleAttrs(`text-align:${alignment}`);
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setTextAlign:
        (alignment) =>
        ({ commands }) => {
          if (!this.options.alignments.includes(alignment)) return false;
          return this.options.types
            .map((type) => commands.updateAttributes(type, { textAlign: alignment }))
            .some((response) => response);
        },
      unsetTextAlign:
        () =>
        ({ commands }) => {
          return this.options.types
            .map((type) => commands.resetAttributes(type, "textAlign"))
            .some((response) => response);
        },
      toggleTextAlign:
        (alignment) =>
        ({ editor, commands }) => {
          if (!this.options.alignments.includes(alignment)) return false;
          if (editor.isActive({ textAlign: alignment })) return commands.unsetTextAlign();
          return commands.setTextAlign(alignment);
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      "Mod-Shift-l": () => this.editor.commands.setTextAlign("left"),
      "Mod-Shift-e": () => this.editor.commands.setTextAlign("center"),
      "Mod-Shift-r": () => this.editor.commands.setTextAlign("right"),
      "Mod-Shift-j": () => this.editor.commands.setTextAlign("justify"),
    };
  },
});
