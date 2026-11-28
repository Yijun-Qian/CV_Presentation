import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { useUIStore } from '@/store';
import { useMediaQuery } from '@/hooks';
import { cx } from '@/utils/format';
import { pagePath } from '@/utils/navigation';

/**
 * 子页面左侧导航
 * ------------------------------------------------------------
 * - 桌面端默认展开，内容区右移；点击收起后仅保留左上角 MENU 按钮
 * - 移动端作为左侧抽屉，带遮罩，路由切换 / ESC / 遮罩点击都会关闭
 */
export function SideNav(): ReactNode {
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const open = useUIStore((state) => state.sideNavOpen);
  const setSideNavOpen = useUIStore((state) => state.setSideNavOpen);
  const toggleSideNav = useUIStore((state) => state.toggleSideNav);

  // 进入移动端或切换页面后关闭抽屉，避免遮罩滞留
  useEffect(() => {
    if (!isDesktop) setSideNavOpen(false);
  }, [isDesktop, pathname, setSideNavOpen]);

  useEffect(() => {
    if (!open || isDesktop) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setSideNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, isDesktop, setSideNavOpen]);

  const closeOnMobile = (): void => {
    if (!isDesktop) setSideNavOpen(false);
  };

  return (
    <>
      {open && !isDesktop ? (
        <button
          type="button"
          className="side-nav__backdrop"
          aria-label="关闭页面导航"
          onClick={() => setSideNavOpen(false)}
        />
      ) : null}

      <aside
        id="primary-side-nav"
        className={cx('side-nav', open && 'is-open')}
        aria-label="页面导航"
        aria-hidden={!open}
      >
        <header className="side-nav__head">
          <Link className="side-nav__brand" to="/" onClick={closeOnMobile}>
            <span className="side-nav__mark" aria-hidden="true">
              ◇
            </span>
            <span>
              <span className="side-nav__name">EMBODIED / LAB</span>
              <span className="side-nav__sub">UNDERGRADUATE PORTFOLIO</span>
            </span>
          </Link>
          <button
            type="button"
            className="side-nav__collapse"
            aria-label="隐藏侧边导航"
            onClick={toggleSideNav}
          >
            <span aria-hidden="true">‹</span>
          </button>
        </header>

        <nav className="side-nav__links" aria-label="页面链接">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={pagePath(item.id)}
              end={item.id === 'home'}
              onClick={closeOnMobile}
              className={({ isActive }) =>
                cx('side-nav__link', isActive && 'is-active')
              }
            >
              <span className="side-nav__index">{item.index}</span>
              <span className="side-nav__body">
                <span className="side-nav__label">{item.label}</span>
                <span className="side-nav__en">{item.en}</span>
              </span>
              <span className="side-nav__arrow" aria-hidden="true">
                ↗
              </span>
            </NavLink>
          ))}
        </nav>

        <footer className="side-nav__foot">
          <span>EMBODIED INTELLIGENCE</span>
          <span>2026</span>
        </footer>
      </aside>

      {!open ? (
        <button
          type="button"
          className="side-nav__launcher"
          aria-label="打开侧边导航"
          aria-expanded={open}
          aria-controls="primary-side-nav"
          onClick={() => setSideNavOpen(true)}
        >
          <span className="side-nav__launcher-mark" aria-hidden="true">
            ◇
          </span>
          <span className="side-nav__launcher-text">MENU</span>
          <span className="side-nav__launcher-icon" aria-hidden="true">
            ☰
          </span>
        </button>
      ) : null}
    </>
  );
}
