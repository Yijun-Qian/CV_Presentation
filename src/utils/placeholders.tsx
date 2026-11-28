/**
 * 占位符渲染
 * ------------------------------------------------------------
 * Mock 数据中使用 `{{TOKEN}}` 形式标记待替换信息。
 * 渲染时会转换为带虚线框的 `<TOKEN>` 样式，既提示「待替换」，
 * 又保持蓝色科研风视觉统一。
 */
import { Fragment, type ReactNode } from 'react';

const PLACEHOLDER_PATTERN = /\{\{([A-Z0-9_]+)\}\}/g;

export function renderPlaceholders(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const regex = new RegExp(PLACEHOLDER_PATTERN.source, 'g');
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(text);

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[1];
    parts.push(
      <span
        key={`${token}-${match.index}`}
        className="ph"
        title={`占位符：{{${token}}}`}
      >
        &lt;{token}&gt;
      </span>,
    );
    lastIndex = regex.lastIndex;
    match = regex.exec(text);
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  if (!parts.length) return text;

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>{part}</Fragment>
      ))}
    </>
  );
}

interface PlaceholderTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

/** 便捷组件版本，供标题 / 简介等富文本使用 */
export function PlaceholderText({
  text,
  className,
  as: Tag = 'span',
}: PlaceholderTextProps): ReactNode {
  return <Tag className={className}>{renderPlaceholders(text)}</Tag>;
}
