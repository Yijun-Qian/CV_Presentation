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
