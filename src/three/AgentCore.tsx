/**
 * 智能体线框本体
 * ------------------------------------------------------------
 * 具身智能的抽象图腾：
 * - 外层二十面体线框 + 内核发光球体
 * - 三条不同倾角的轨道环与卫星节点
 * - 悬停放大 / 点击选中，状态全部来自 Zustand
 */
import { useRef } from 'react';
import type { ReactElement } from 'react';
import { useFrame } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { QUALITY_PRESETS, SECTION_SCENE } from '@/config/sections';
import { useSceneStore } from '@/store';
import { setSceneHoverCursor } from '@/utils/cursor';

interface OrbitConfig {
  radius: number;
  rotation: [number, number, number];
}

const ORBITS: OrbitConfig[] = [
  { radius: 1.85, rotation: [Math.PI / 2.35, 0.25, 0] },
  { radius: 2.15, rotation: [Math.PI / 1.85, -0.35, 0.2] },
  { radius: 2.45, rotation: [Math.PI / 2.9, 0.15, -0.25] },
];

export function AgentCore(): ReactElement {
  const rootRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const quality = useSceneStore((state) => state.quality);
  const accent = useSceneStore(
    (state) => SECTION_SCENE[state.activeSection].accent,
  );
  const hovered = useSceneStore((state) => state.hoveredNodeId === 'agent-core');
  const selected = useSceneStore(
    (state) => state.selectedNodeId === 'agent-core',
  );
  const active = hovered || selected;

  useFrame((state, delta) => {
    const { autoRotate, reducedMotion, pointer } = useSceneStore.getState();
    const root = rootRef.current;
    const orbits = orbitRef.current;
    const core = coreRef.current;
    if (!root) return;

    const motion = reducedMotion ? 0.1 : 1;
    const spin = autoRotate ? 1 : 0.15;

    root.rotation.y += delta * 0.16 * motion * spin;
    root.rotation.x = THREE.MathUtils.damp(
      root.rotation.x,
      pointer.y * -0.08 * motion,
      1.8,
      delta,
    );
    root.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.09 * motion;

    const targetScale = active ? 1.06 : 1;
    const next = THREE.MathUtils.damp(root.scale.x, targetScale, 6, delta);
    root.scale.setScalar(next);

    if (orbits) {
      orbits.rotation.z += delta * 0.05 * motion * spin;
    }
    if (core) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.06 * motion;
      core.scale.setScalar(pulse);
    }
  });

  const handleOver = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation();
    useSceneStore.getState().hoverNode('agent-core');
    setSceneHoverCursor(true);
  };

  const handleOut = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation();
    if (useSceneStore.getState().hoveredNodeId === 'agent-core') {
      useSceneStore.getState().hoverNode(null);
    }
    setSceneHoverCursor(false);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>): void => {
    event.stopPropagation();
    useSceneStore.getState().selectNode('agent-core');
    setSceneHoverCursor(false);
  };

  return (
    <group ref={rootRef}>
      {/* 外层柔光，营造能量场 */}
      <mesh>
        <sphereGeometry args={[2.15, 32, 32]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.035}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 可交互的线框主体 */}
      <mesh
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <icosahedronGeometry args={[1.5, QUALITY_PRESETS[quality].nodeDetail]} />
        <meshBasicMaterial
          color={accent}
          wireframe
          transparent
          opacity={active ? 0.78 : 0.48}
        />
      </mesh>

      {/* 中央发光核 */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.22, 1]} />
        <meshBasicMaterial color="#7dd3fc" />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 轨道环与卫星节点 */}
      <group ref={orbitRef}>
        {ORBITS.map((orbit, index) => (
          <group key={orbit.radius} rotation={orbit.rotation}>
            <mesh>
              <torusGeometry args={[orbit.radius, 0.004, 3, 160]} />
              <meshBasicMaterial
                color={accent}
                transparent
                opacity={0.28}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
            <mesh
              position={[orbit.radius * Math.cos(index * 2.1), orbit.radius * Math.sin(index * 2.1), 0]}
            >
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color="#bae6fd" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
