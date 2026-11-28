/**
 * 场景装配
 * ------------------------------------------------------------
 * 所有 3D 元素在此组合，顺序即渲染顺序（除 renderOrder 覆盖外）。
 */
import type { ReactElement } from 'react';
import { useSceneStore } from '@/store';
import { AgentCore } from './AgentCore';
import { CameraRig } from './CameraRig';
import { Effects } from './Effects';
import { GridFloor } from './GridFloor';
import { HomeNav } from './HomeNav';
import { NeuralGraph } from './NeuralGraph';
import { NeuralParticles } from './NeuralParticles';
import { ScanRings } from './ScanRings';
import { SceneBackdrop } from './SceneBackdrop';

export function Scene(): ReactElement {
  const showGrid = useSceneStore((state) => state.showGrid);
  const activeSection = useSceneStore((state) => state.activeSection);

  return (
    <>
      <color attach="background" args={['#03060f']} />
      <fog attach="fog" args={['#03060f', 14, 36]} />

      <SceneBackdrop />
      <CameraRig />

      <NeuralParticles />
      <AgentCore />
      {activeSection === 'home' ? <HomeNav /> : <NeuralGraph />}

      {showGrid ? <GridFloor /> : null}
      <ScanRings />

      <Effects />
    </>
  );
}
