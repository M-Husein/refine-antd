import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface BulletListProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles a bullet list. */
export const BulletList = (props: BulletListProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("bulletList"), disabled: !e.isEditable || !e.can().chain().focus().toggleBulletList().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<UnorderedListOutlined />}
      disabled={disabled}
      title="Bullet list"
      onClick={() => editor.chain().focus().toggleBulletList().run()}
      {...props}
    />
  );
};

// BulletList.displayName = "BulletList";