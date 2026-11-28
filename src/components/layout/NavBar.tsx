import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '@/config/sections';
import { profile } from '@/data/mock';
import { useUIStore } from '@/store';
import { cx } from '@/utils/format';
import { pageIdFromPath, pagePath } from '@/utils/navigation';
import { StatusDot } from '../ui/Tag';

/** 顶部导航：多页面路由高亮 + 移动端抽屉 + 滚动锁定 */
export function NavBar(): ReactNode {
  const { pathname } = useLocation();
  const activeId = pageIdFromPath(pathname);
  const mobileNavOpen = useUIStore((state) => state.mobileNavOpen);
  const closeMobileNav = useUIStore((state) => state.closeMobileNav);
  const toggleMobileNav = useUIStore((state) => state.toggleMobileNav);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') closeMobileNav();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileNavOpen, closeMobileNav]);

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <Link className="brand" to="/" aria-label="回到首页">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3.5 27 10v12L16 28.5 5 22V10L16 3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="16" cy="16" r="3.4" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="16" cy="7.6" r="1.3" fill="currentColor" />
                <circle cx="23.4" cy="12.4" r="1.3" fill="currentColor" />
                <circle cx="23.4" cy="19.6" r="1.3" fill="currentColor" />
                <circle cx="16" cy="24.4" r="1.3" fill="currentColor" />
                <circle cx="8.6" cy="19.6" r="1.3" fill="currentColor" />
                <circle cx="8.6" cy="12.4" r="1.3" fill="currentColor" />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__name">
                EMBODIED<span className="brand__slash">/</span>LAB
              </span>
              <span className="brand__sub">RESEARCH PORTFOLIO</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={pagePath(item.id)}
                end={item.id === 'home'}
                className={({ isActive }) =>
                  cx('nav__link', isActive && 'is-active')
                }
              >
                <span className="nav__index">{item.index}</span>
                <span className="nav__label">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav__meta">
            <span className="nav__status">
              <StatusDot />
              <span>SYSTEM ONLINE</span>
            </span>
            <button
              type="button"
              className={cx('nav__toggle', mobileNavOpen && 'is-open')}
              aria-label={mobileNavOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav"
              onClick={toggleMobileNav}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileNavOpen ? (
          <motion.div
            id="mobile-nav"
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="移动端导航">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.id}
                  to={pagePath(item.id)}
                  end={item.id === 'home'}
                  onClick={closeMobileNav}
                  className={({ isActive }) =>
                    cx('mobile-nav__link', isActive && 'is-active')
                  }
                >
                  <span className="mobile-nav__index">{item.index}</span>
                  <span className="mobile-nav__label">{item.label}</span>
                  <span className="mobile-nav__en">{item.en}</span>
                </NavLink>
              ))}
            </nav>
            <div className="mobile-nav__foot">
              <span>{profile.role}</span>
              <span>
                {activeId ? `CURRENT / ${activeId.toUpperCase()}` : 'SIGNAL LOST'} · BLUE
                PROTOCOL · 2026
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
