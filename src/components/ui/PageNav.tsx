import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import type { SectionId } from '@/types';
import { pagePath } from '@/utils/navigation';

interface PageNavProps {
  current: SectionId;
}

/** 页面底部的上一页 / 下一页导航，让多页面结构形成可循环浏览的节奏 */
export function PageNav({ current }: PageNavProps): ReactNode {
  const index = NAV_ITEMS.findIndex((item) => item.id === current);
  const previous = NAV_ITEMS[(index - 1 + NAV_ITEMS.length) % NAV_ITEMS.length];
  const next = NAV_ITEMS[(index + 1) % NAV_ITEMS.length];

  return (
    <nav className="page-nav" aria-label="上一页 / 下一页">
      {current !== 'home' ? (
        <Link className="page-nav__link" to={pagePath(previous.id)}>
          <span className="page-nav__hint">← PREV / {previous.index}</span>
          <span className="page-nav__title">{previous.label}</span>
          <span className="page-nav__en">{previous.en}</span>
        </Link>
      ) : (
        <span className="page-nav__spacer" />
      )}

      {current !== 'contact' ? (
        <Link className="page-nav__link page-nav__link--next" to={pagePath(next.id)}>
          <span className="page-nav__hint">NEXT / {next.index} →</span>
          <span className="page-nav__title">{next.label}</span>
          <span className="page-nav__en">{next.en}</span>
        </Link>
      ) : (
        <span className="page-nav__spacer" />
      )}
    </nav>
  );
}
