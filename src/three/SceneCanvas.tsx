/**
 * 3D 画布容器
 * ------------------------------------------------------------
 * - 固定在视口背景层，内容层以透明覆盖其上
 * - DPR 与粒子密度由 quality 档位控制
 * - 点击空白处取消 3D 节点选中
 */
import type { ReactElement } from 'react';
import { Canvas } from '@react-three/fiber';
import { QUALITY_PRESETS } from '@/config/sections';
import { useSceneStore } from '@/store';
import { setSceneHoverCursor } from '@/utils/cursor';
import { Scene } from './Scene';
import { SceneErrorBoundary } from './SceneErrorBoundary';

export function SceneCanvas({ isHome }: { isHome: boolean }): ReactElement {
  const quality = useSceneStore((state) => state.quality);
  const preset = QUALITY_PRESETS[quality];

  return (
    <div className="scene-layer" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          dpr={preset.dpr}
          camera={{ position: [0, 2.6, 17], fov: 42, near: 0.1, far: 70 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
          }}
          frameloop="always"
          onCreated={({ gl }) => {
            gl.setClearColor('#03060f');
            useSceneStore.getState().markSceneReady();
          }}
          onPointerMissed={() => {
            useSceneStore.getState().clearSelection();
            setSceneHoverCursor(false);
          }}
        >
          <Scene isHome={isHome} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
