import type { ReactNode } from 'react';
import { cx } from '@/utils/format';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps): ReactNode {
  return (
    <header className={cx('section-header', className)}>
      <div className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__rule" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-desc">{description}</p> : null}
    </header>
  );
}
