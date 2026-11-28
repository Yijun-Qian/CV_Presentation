import type { ReactNode } from 'react';
import { cx } from '@/utils/format';

interface TagProps {
  children: ReactNode;
  tone?: 'default' | 'accent' | 'muted';
  className?: string;
}

export function Tag({ children, tone = 'default', className }: TagProps): ReactNode {
  return (
    <span className={cx('tag', `tag--${tone}`, className)}>{children}</span>
  );
}

interface StatusDotProps {
  tone?: 'online' | 'idle';
  label?: string;
}

/** 呼吸状态点 */
export function StatusDot({ tone = 'online', label }: StatusDotProps): ReactNode {
  return (
    <span className={cx('status-dot', `status-dot--${tone}`)} aria-hidden={!label}>
      <span className="status-dot__ping" />
      <span className="status-dot__core" />
      {label ? <span className="status-dot__label">{label}</span> : null}
    </span>
  );
}
