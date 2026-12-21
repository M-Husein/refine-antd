import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { RedoOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface RedoProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — redoes the last undone change. */
export const Redo = (props: RedoProps) => {
  const editor = useRichTextEditor();
  const disabled = useRichTextEditorState((e) => !e || !e.isEditable || !e.can().redo());
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      icon={<RedoOutlined />}
      disabled={disabled}
      title="Redo"
      onClick={() => editor.chain().focus().redo().run()}
      {...props}
    />
  );
};

// Redo.displayName = "Redo";