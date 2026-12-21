import { type ReactNode, type Ref } from "react";
import { Button, Dropdown, type ButtonProps, type MenuProps } from "antd";
import {
  AlignCenterOutlined,
  AlignLeftOutlined,
  AlignRightOutlined,
  DownOutlined,
} from "@ant-design/icons";
import type { Editor as TiptapEditor } from "@tiptap/core";
import { useRichTextEditor, useRichTextEditorState } from "../Context";
import {
  TEXT_ALIGNMENTS,
  isTextAlignValue,
  type TextAlignValue,
} from "@/components/RichText/core/extensions/text-align";

export interface TextAlignProps extends Omit<ButtonProps, "onClick"> {
  /** Which alignments to offer in the dropdown. Defaults to all four. */
  alignments?: TextAlignValue[];
  ref?: Ref<HTMLButtonElement>;
}

const JustifyIcon = () => (
  <span className="anticon" role="img" aria-label="align-justify">
    <svg
      viewBox="0 0 1024 1024"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M112 160h800v72H112zM112 368h800v72H112zM112 576h800v72H112zM112 784h800v72H112z" />
    </svg>
  </span>
);

const ALIGNMENT_META: Record<TextAlignValue, { label: string; icon: ReactNode }> = {
  left: { label: "Align left", icon: <AlignLeftOutlined /> },
  center: { label: "Align center", icon: <AlignCenterOutlined /> },
  right: { label: "Align right", icon: <AlignRightOutlined /> },
  justify: { label: "Justify", icon: <JustifyIcon /> },
};

const resolveAlignment = (editor: TiptapEditor): TextAlignValue => {
  const attrs = editor.isActive("heading")
    ? editor.getAttributes("heading")
    : editor.getAttributes("paragraph");
  return isTextAlignValue(attrs?.textAlign) ? attrs.textAlign : "left";
};

/** Editor control — sets text alignment on the selected paragraphs/headings. */
export const TextAlign = ({
  alignments = [...TEXT_ALIGNMENTS],
  disabled: disabledProp,
  ref,
  ...props
}: TextAlignProps) => {
  const editor = useRichTextEditor();
  const { current, disabled } = useRichTextEditorState((e) => {
    if (!e) return { current: "left" as TextAlignValue, disabled: true };
    const active = resolveAlignment(e);
    return { current: active, disabled: !e.isEditable || !e.can().setTextAlign(active) };
  });

  if (!editor) return null;

  const isDisabled = Boolean(disabledProp) || disabled;
  const selectedKeys = alignments.includes(current) ? [current] : [];
  const items: MenuProps["items"] = alignments.map((value) => ({
    key: value,
    icon: ALIGNMENT_META[value].icon,
    label: ALIGNMENT_META[value].label,
  }));

  const apply = (value: TextAlignValue) => {
    const chain = editor.chain().focus();
    if (value === "left") chain.unsetTextAlign().run();
    else chain.setTextAlign(value).run();
  };

  const meta = ALIGNMENT_META[current];

  return (
    <Dropdown
      trigger={["click"]}
      disabled={isDisabled}
      menu={{
        selectable: true,
        selectedKeys,
        items,
        onClick: ({ key }) => {
          if (isTextAlignValue(key)) apply(key);
        },
      }}
    >
      <Button
        ref={ref}
        icon={meta.icon}
        disabled={isDisabled}
        title={`Text align (${meta.label})`}
        aria-label={`Text align (${meta.label})`}
        {...props}
      >
        <DownOutlined style={{ fontSize: 10 }} />
      </Button>
    </Dropdown>
  );
};
