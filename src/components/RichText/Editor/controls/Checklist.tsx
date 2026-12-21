import { type Ref } from "react";
import { Button, type ButtonProps } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import { useRichTextEditor, useRichTextEditorState } from "../Context";

export interface ChecklistProps extends Omit<ButtonProps, "onClick"> {
  ref?: Ref<HTMLButtonElement>;
}

/** Editor control — toggles a checklist (task list). */
export const Checklist = (props: ChecklistProps) => {
  const editor = useRichTextEditor();
  const { active, disabled } = useRichTextEditorState((e) =>
    e
      ? { active: e.isActive("taskItem"), disabled: !e.isEditable || !e.can().chain().focus().toggleTaskList().run() }
      : { active: false, disabled: true },
  );
  if (!editor) return null;
  return (
    <Button
      // ref={ref}
      type={active ? "primary" : "default"}
      icon={<CheckOutlined />}
      disabled={disabled}
      title="Checklist"
      onClick={() => editor.chain().focus().toggleTaskList().run()}
      {...props}
    />
  );
};

// Checklist.displayName = "Checklist";