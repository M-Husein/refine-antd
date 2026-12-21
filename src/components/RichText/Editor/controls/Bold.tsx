import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { BoldOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface BoldProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles the bold mark. Not a toolbar; place it anywhere. */
export const Bold = (props: BoldProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("bold"), disabled: !e.isEditable || !e.can().chain().focus().toggleBold().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<BoldOutlined />}
      disabled={disabled}
      title="Bold"
      onClick={() => editor.chain().focus().toggleBold().run()}
      {...props}
    />
  );
};

// Bold.displayName = "Bold";