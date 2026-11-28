import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '@/config/sections';
import { SCENE_NODES } from '@/data/mock';
import { useSceneStore, useUIStore } from '@/store';
import type { QualityLevel } from '@/types';
import { cx, pad } from '@/utils/format';

const QUALITY_LABEL: Record<QualityLevel, string> = {
  high: 'HIGH',
  medium: 'MED',
  low: 'LOW',
};

interface ConsoleToggleProps {
  label: string;
  hint?: string;
  checked: boolean;
  onToggle: () => void;
}

function ConsoleToggle({
  label,
  hint,
  checked,
  onToggle,
}: ConsoleToggleProps): ReactNode {
  return (
    <div className="console-row">
      <div className="console-row__text">
        <span className="console-row__label">{label}</span>
        {hint ? <span className="console-row__hint">{hint}</span> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={cx('switch', checked && 'is-on')}
        onClick={onToggle}
      >
        <span className="switch__thumb" />
      </button>
    </div>
  );
}

/** 右下角 3D 控制台：把场景开关、质量档位与实时读数暴露给用户 */
export function SceneConsole(): ReactNode {
  const consoleOpen = useUIStore((state) => state.consoleOpen);
  const toggleConsole = useUIStore((state) => state.toggleConsole);

  const activeSection = useSceneStore((state) => state.activeSection);
  const autoRotate = useSceneStore((state) => state.autoRotate);
  const postprocessing = useSceneStore((state) => state.postprocessing);
  const showGrid = useSceneStore((state) => state.showGrid);
  const quality = useSceneStore((state) => state.quality);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);

  const sectionLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.en ?? 'HOME';

  return (
    <div className="console">
      <AnimatePresence>
        {consoleOpen ? (
          <motion.aside
            id="scene-console-panel"
            className="console__panel surface"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            aria-label="3D 场景控制台"
          >
            <header className="console__head">
              <div>
                <p className="console__kicker">SCENE CONTROL</p>
                <p className="console__title">3D 控制台</p>
              </div>
              <span className="console__badge">
                <span className="console__badge-dot" />
                LIVE
              </span>
            </header>

            <div className="console__readouts">
              <div>
                <span>PAGE</span>
                <strong>{sectionLabel}</strong>
              </div>
              <div>
                <span>QUALITY</span>
                <strong>{QUALITY_LABEL[quality]}</strong>
              </div>
              <div>
                <span>NODES</span>
                <strong>{pad(SCENE_NODES.length)}</strong>
              </div>
              <div>
                <span>SCROLL</span>
                <strong>{Math.round(scrollProgress * 100)}%</strong>
              </div>
            </div>

            <div className="console__body">
              <ConsoleToggle
                label="自动旋转"
                hint="AUTO ORBIT"
                checked={autoRotate}
                onToggle={() => useSceneStore.getState().toggleAutoRotate()}
              />
              <ConsoleToggle
                label="后期处理"
                hint="BLOOM / DOF"
                checked={postprocessing}
                onToggle={() => useSceneStore.getState().togglePostprocessing()}
              />
              <ConsoleToggle
                label="空间网格"
                hint="GRID FLOOR"
                checked={showGrid}
                onToggle={() => useSceneStore.getState().toggleGrid()}
              />
              <div className="console-row">
                <div className="console-row__text">
                  <span className="console-row__label">渲染质量</span>
                  <span className="console-row__hint">PERFORMANCE</span>
                </div>
                <button
                  type="button"
                  className="quality-button"
                  onClick={() => useSceneStore.getState().cycleQuality()}
                  aria-label="切换渲染质量"
                >
                  {QUALITY_LABEL[quality]}
                </button>
              </div>
            </div>

            <footer className="console__foot">
              <span>悬停 / 点击 3D 节点查看详情</span>
              <button
                type="button"
                className="ghost-link"
                onClick={() => useSceneStore.getState().resetInteraction()}
              >
                重置
              </button>
            </footer>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        className={cx('console__trigger', consoleOpen && 'is-open')}
        onClick={toggleConsole}
        aria-expanded={consoleOpen}
        aria-controls="scene-console-panel"
        aria-label={consoleOpen ? '收起 3D 控制台' : '展开 3D 控制台'}
      >
        <span className="console__trigger-core">3D</span>
        <span className="console__trigger-label">SCENE</span>
        <span className="console__trigger-dot" aria-hidden="true" />
      </button>
    </div>
  );
}
