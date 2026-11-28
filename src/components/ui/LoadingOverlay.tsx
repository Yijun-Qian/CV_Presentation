import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '@/data/mock';
import { useUIStore } from '@/store';

const BOOT_STEPS = [
  { threshold: 0, label: '初始化渲染管线 · render pipeline' },
  { threshold: 24, label: '构建神经节点拓扑 · node topology' },
  { threshold: 48, label: '注入恒星球面粒子 · particle field' },
  { threshold: 72, label: '校准相机与后期处理 · camera / post fx' },
  { threshold: 91, label: '建立交互通道 · interaction bus' },
];

/** 启动加载层：展示「系统自检」过程，WebGL 就绪后自动淡出 */
export function LoadingOverlay(): ReactNode {
  const booted = useUIStore((state) => state.booted);
  const progress = useUIStore((state) => state.bootProgress);
  const rounded = Math.round(progress);
  const activeStep = BOOT_STEPS.reduce(
    (acc, step) => (progress >= step.threshold ? step : acc),
    BOOT_STEPS[0],
  );

  return (
    <AnimatePresence>
      {!booted ? (
        <motion.div
          className="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label="场景加载中"
        >
          <div className="boot__grid" aria-hidden="true" />
          <div className="boot__panel">
            <div className="boot__brand">
              <span className="boot__mark" aria-hidden="true">
                <span className="boot__mark-ring" />
                <span className="boot__mark-core" />
              </span>
              <div>
                <p className="boot__eyebrow">EMBODIED INTELLIGENCE · PORTFOLIO</p>
                <h1 className="boot__title">{profile.name.replace(/[{}]/g, '')}</h1>
              </div>
            </div>

            <div className="boot__bar" aria-hidden="true">
              <motion.span
                className="boot__bar-fill"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: 'linear' }}
              />
              <span className="boot__bar-ticks" />
            </div>

            <div className="boot__meta">
              <span className="boot__percent">{rounded.toString().padStart(3, '0')}%</span>
              <span className="boot__step">{activeStep.label}</span>
            </div>

            <ul className="boot__log">
              {BOOT_STEPS.map((step) => {
                const done = progress >= step.threshold + 12;
                return (
                  <li
                    key={step.threshold}
                    className={done ? 'is-done' : progress >= step.threshold ? 'is-active' : ''}
                  >
                    <span className="boot__log-state">{done ? 'OK' : progress >= step.threshold ? '>>' : '--'}</span>
                    <span>{step.label}</span>
                  </li>
                );
              })}
            </ul>

            <p className="boot__hint">
              正在进入蓝色科研空间 / entering the blue research space
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
