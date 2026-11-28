import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface EmptyStateProps {
  eyebrow?: string;
  title?: string;
  description: string;
  meta?: string[];
  action?: ReactNode;
}

/** 内容尚未产出时的统一空状态：大标题固定为「敬请期待」 */
export function EmptyState({
  eyebrow = 'PENDING / 敬请期待',
  title = '敬请期待',
  description,
  meta,
  action,
}: EmptyStateProps): ReactNode {
  return (
    <Reveal className="empty-state surface">
      <span className="empty-state__mark" aria-hidden="true">
        ◌
      </span>
      <p className="panel-kicker">{eyebrow}</p>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__desc">{description}</p>

      {meta?.length ? (
        <div className="empty-state__meta">
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : null}

      {action ? <div className="empty-state__action">{action}</div> : null}
    </Reveal>
  );
}
