/**
 * 启动加载进度：等待 WebGL 场景就绪 + 一段最短展示时长，
 * 让「系统初始化」动画既真实又不过度拖沓。
 * 若 WebGL 初始化失败，8 秒后自动放行，保证内容始终可访问。
 */
import { useEffect } from 'react';
import { useSceneStore, useUIStore } from '@/store';

const MIN_BOOT_MS = 1100;
const FAILSAFE_MS = 8000;

export function useBootSequence(): void {
  const sceneReady = useSceneStore((state) => state.sceneReady);
  const booted = useUIStore((state) => state.booted);

  useEffect(() => {
    if (booted) return;

    const startedAt = performance.now();
    let frame = 0;
    let progress = useUIStore.getState().bootProgress;
    let last = startedAt;

    const tick = (now: number): void => {
      const delta = Math.min(0.12, (now - last) / 1000);
      last = now;

      const ready = useSceneStore.getState().sceneReady;
      const elapsed = now - startedAt;
      const ceiling = ready && elapsed >= MIN_BOOT_MS ? 100 : 96;
      // 越接近上限越慢，形成自然的加载曲线
      const speed = ready ? 60 + progress * 2.2 : 34 + progress * 1.1;
      progress = Math.min(ceiling, progress + speed * delta);
      useUIStore.getState().setBootProgress(progress);

      if (progress >= 100) {
        useUIStore.getState().completeBoot();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    const failsafe = window.setTimeout(() => {
      if (!useUIStore.getState().booted) useUIStore.getState().completeBoot();
    }, FAILSAFE_MS);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
    };
  }, [booted, sceneReady]);
}
