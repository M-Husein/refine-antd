import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { CodeOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface CodeBlockProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Editor control — toggles a code block on the current block. Works with
 * the plain code block `createCoreExtensions()` ships; add
 * `createCodeBlockEditorExtensions()` to `extensions` to get the
 * CodeMirror-backed one (language/theme Selects, copy, line numbers).
 * Typing three backticks and a space inserts one too.
 */
export const CodeBlock = (props: CodeBlockProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("codeBlock"), disabled: !e.isEditable || !e.can().chain().focus().toggleCodeBlock().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<CodeOutlined />}
      disabled={disabled}
      title="Code block"
      onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      {...props}
    />
  );
};

// CodeBlock.displayName = "CodeBlock";