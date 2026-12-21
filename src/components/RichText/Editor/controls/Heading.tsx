import { type Ref } from "react";
import { Select, type RefSelectProps, type SelectProps } from "antd";
import { useRichTextEditor } from "../Context";

export interface HeadingProps {
  /** Which heading levels to offer. Defaults to all six (1-6) plus "Paragraph". */
  levels?: (1 | 2 | 3 | 4 | 5 | 6)[];
  /** Select size, e.g. `small` to match the other toolbar controls. */
  size?: SelectProps["size"];
  style?: React.CSSProperties;
  className?: string;
  ref?: Ref<RefSelectProps>;
}

/** Editor control — sets the block to a paragraph or a heading level. */
export const Heading = ({ 
  ref, 
  levels = [1, 2, 3, 4, 5, 6], 
  size,
  style, 
  className 
}: HeadingProps) => {
  const editor = useRichTextEditor();
  if (!editor) return null;

  const current = levels.find((level) => editor.isActive("heading", { level })) ?? 0;

  return (
    <Select
      ref={ref}
      size={size}
      style={{ width: 105, ...style }}
      className={className}
      value={current}
      onChange={(level: number) => {
        if (level === 0) {
          editor.chain().focus().setParagraph().run();
        } else {
          editor
            .chain()
            .focus()
            .toggleHeading({ level: level as 1 | 2 | 3 | 4 | 5 | 6 })
            .run();
        }
      }}
      options={[
        { value: 0, label: "Paragraph" },
        ...levels.map((level) => ({ value: level, label: "Heading " + level })),
      ]}
    />
  );
};


// Heading.displayName = "Heading";