import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { StrikethroughOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface StrikethroughProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles the strikethrough mark. */
export const Strikethrough = (props: StrikethroughProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("strike"), disabled: !e.isEditable || !e.can().chain().focus().toggleStrike().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<StrikethroughOutlined />}
      disabled={disabled}
      title="Strikethrough"
      onClick={() => editor.chain().focus().toggleStrike().run()}
      {...props}
    />
  );
};

// Strikethrough.displayName = "Strikethrough";