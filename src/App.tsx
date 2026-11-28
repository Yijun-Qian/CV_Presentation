import { MotionConfig, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { HudFrame } from '@/components/layout/HudFrame';
import { NavBar } from '@/components/layout/NavBar';
import { PageRail } from '@/components/layout/PageRail';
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
import { SceneCanvas } from '@/three';

export default function App() {
  const location = useLocation();

  // 全局事件 → Zustand：启动进度、指针、页面滚动、路由同步
  useBootSequence();
  usePointerTracking();
  useScrollProgress();
  useRouteSync();

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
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

        <SceneCanvas />

        <div className="page">
          <HudFrame />
          <ScrollProgress />
          <NavBar />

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
          <PageRail />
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
