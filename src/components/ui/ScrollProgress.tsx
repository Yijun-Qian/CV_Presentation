import type { ReactNode } from 'react';
import { useSceneStore } from '@/store';

/** 顶部滚动进度线，与 Zustand 中的 scrollProgress 同步 */
export function ScrollProgress(): ReactNode {
  const progress = useSceneStore((state) => state.scrollProgress);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span
        className="scroll-progress__bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
