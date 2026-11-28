import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { cx } from '@/utils/format';
import { pagePath } from '@/utils/navigation';

/** 右侧竖向页面指示器（桌面端），与路由 / 3D 相机共享当前页面 */
export function PageRail(): ReactNode {
  return (
    <nav className="section-rail" aria-label="页面快速导航">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.id}
          to={pagePath(item.id)}
          end={item.id === 'home'}
          className={({ isActive }) =>
            cx('section-rail__item', isActive && 'is-active')
          }
          aria-label={`前往${item.label}页面`}
        >
          <span className="section-rail__index">{item.index}</span>
          <span className="section-rail__dot" aria-hidden="true" />
          <span className="section-rail__label">{item.en}</span>
        </NavLink>
      ))}
    </nav>
  );
}
