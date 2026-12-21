import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { UnderlineOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface UnderlineProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles the underline mark. */
export const Underline = (props: UnderlineProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("underline"), disabled: !e.isEditable || !e.can().chain().focus().toggleUnderline().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<UnderlineOutlined />}
      disabled={disabled}
      title="Underline"
      onClick={() => editor.chain().focus().toggleUnderline().run()}
      {...props}
    />
  );
};

// Underline.displayName = "Underline";