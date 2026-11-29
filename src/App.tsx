import { useEffect } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { HudFrame } from '@/components/layout/HudFrame';
import { SideNav } from '@/components/layout/SideNav';
import { LoadingOverlay } from '@/components/ui/LoadingOverlay';
import { NodeDetailPanel } from '@/components/ui/NodeDetailPanel';
import { SceneConsole } from '@/components/ui/SceneConsole';
import { SceneTooltip } from '@/components/ui/SceneTooltip';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import {
  useBootSequence,
  usePointerTracking,
  useRouteSync,
  useScrollProgress,
} from '@/hooks';
import {
  AboutPage,
  ContactPage,
  HomePage,
  NotFoundPage,
  ProjectsPage,
  PublicationsPage,
  ResearchPage,
} from '@/pages';
import { useUIStore } from '@/store';
import { SceneCanvas } from '@/three';
import { cx } from '@/utils/format';
import { bindRouterNavigate } from '@/utils/navigation';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const sideNavOpen = useUIStore((state) => state.sideNavOpen);
  const hasSideNav = !isHome;

  // 3D HTML 标签脱离 Router 上下文，通过全局绑定实现 SPA 跳转
  useEffect(() => {
    bindRouterNavigate(navigate);
    return () => bindRouterNavigate(null);
  }, [navigate]);

  // 全局事件 → Zustand：启动进度、指针、页面滚动、路由同步
  useBootSequence();
  usePointerTracking();
  useScrollProgress();
  useRouteSync();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={cx(
          'app',
          hasSideNav && sideNavOpen && 'app--side-nav-open',
        )}
      >
        <a
          className="skip-link"
          href="#main"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('main')?.focus();
          }}
        >
          跳到主要内容
        </a>

        <SceneCanvas isHome={isHome} />

        <div className="page">
          <HudFrame />
          <ScrollProgress />
          {hasSideNav ? <SideNav /> : null}

          <main id="main" tabIndex={-1}>
            <motion.div
              key={location.pathname}
              className="route-view"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/publications" element={<PublicationsPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </main>

          <Footer />
          <SceneConsole />
          <SceneTooltip />
          <NodeDetailPanel />
        </div>

        <div className="screen-fx" aria-hidden="true" />
        <LoadingOverlay />
      </div>
    </MotionConfig>
  );
}

