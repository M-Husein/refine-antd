import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { ItalicOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface ItalicProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles the italic mark. */
export const Italic = (props: ItalicProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("italic"), disabled: !e.isEditable || !e.can().chain().focus().toggleItalic().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<ItalicOutlined />}
      disabled={disabled}
      title="Italic"
      onClick={() => editor.chain().focus().toggleItalic().run()}
      {...props}
    />
  );
};

// Italic.displayName = "Italic";