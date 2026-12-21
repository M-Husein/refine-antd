import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { OrderedListOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface OrderedListProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles an ordered list. */
export const OrderedList = (props: OrderedListProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("orderedList"), disabled: !e.isEditable || !e.can().chain().focus().toggleOrderedList().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<OrderedListOutlined />}
      disabled={disabled}
      title="Ordered list"
      onClick={() => editor.chain().focus().toggleOrderedList().run()}
      {...props}
    />
  );
};

// OrderedList.displayName = "OrderedList";