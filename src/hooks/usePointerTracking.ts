/**
 * 把 DOM 层的指针 / 滚动事件桥接到 Zustand。
 * - 指针位置用于 3D 相机视差与悬浮提示定位
 * - 滚动进度用于 HUD 进度条与场景整体旋转
 * 使用 requestAnimationFrame 节流，避免高频事件造成额外渲染。
 */
import { useEffect } from 'react';
import { useSceneStore } from '@/store';

function writePointer(clientX: number, clientY: number): void {
  if (typeof window === 'undefined') return;
  const width = window.innerWidth || 1;
  const height = window.innerHeight || 1;
  useSceneStore.getState().setPointer({
    x: (clientX / width) * 2 - 1,
    y: -((clientY / height) * 2 - 1),
    clientX,
    clientY,
  });
}

export function usePointerTracking(): void {
  useEffect(() => {
    let frame = 0;
    let pendingX = window.innerWidth / 2;
    let pendingY = window.innerHeight / 2;

    const flush = (): void => {
      frame = 0;
      writePointer(pendingX, pendingY);
    };

    const onPointerMove = (event: PointerEvent): void => {
      // 触摸拖动时不做视差，避免页面滚动带动相机晃动
      if (event.pointerType === 'touch') return;
      pendingX = event.clientX;
      pendingY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    const onPointerLeave = (): void => {
      pendingX = window.innerWidth / 2;
      pendingY = window.innerHeight / 2;
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);
}

export function useScrollProgress(): void {
  useEffect(() => {
    let frame = 0;

    const update = (): void => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      useSceneStore.getState().setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };

    const onScroll = (): void => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
