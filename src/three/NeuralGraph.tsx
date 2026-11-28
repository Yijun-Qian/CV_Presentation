/**
 * 神经节点网络
 * ------------------------------------------------------------
 * - 节点数据来自 `src/data/mock/scene.ts`
 * - 连线通过 BufferGeometry 一次性构建，避免逐帧更新
 * - 每个节点独立处理悬停 / 点击，并同步 Zustand 中的交互状态
 */
import { useEffect, useMemo, useRef } from 'react';
import type { ReactElement } from 'react';
import { useFrame } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { SECTION_SCENE } from '@/config/sections';
import { SCENE_NODES } from '@/data/mock';
import { useSceneStore } from '@/store';
import type { SceneNode } from '@/types';
import { setSceneHoverCursor } from '@/utils/cursor';
import { buildEdgeVertices, NODE_KIND_COLOR } from '@/utils/scene';

interface GraphNodeProps {
  node: SceneNode;
  accent: string;
}

function GraphNode({ node, accent }: GraphNodeProps): ReactElement {
  const nodeRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const hovered = useSceneStore((state) => state.hoveredNodeId === node.id);
  const selected = useSceneStore((state) => state.selectedNodeId === node.id);
  const active = hovered || selected;
  const color = NODE_KIND_COLOR[node.kind];
  const baseColor = useMemo(() => new THREE.Color(color), [color]);
  const highlightColor = useMemo(() => new THREE.Color('#e0f2fe'), []);

  useFrame((state, delta) => {
    const { reducedMotion } = useSceneStore.getState();
    const motion = reducedMotion ? 0.2 : 1;
    const float =
      1 + Math.sin(state.clock.elapsedTime * 1.1 + node.position[0]) * 0.05 * motion;
    const nodeMesh = nodeRef.current;
    const halo = haloRef.current;
    const ring = ringRef.current;

    if (nodeMesh) {
      const target = (active ? 1.85 : 1) * float;
      nodeMesh.scale.setScalar(
        THREE.MathUtils.damp(nodeMesh.scale.x, target, 7, delta),
      );
      const material = nodeMesh.material as THREE.MeshBasicMaterial;
      material.color.lerp(active ? highlightColor : baseColor, Math.min(1, delta * 8));
    }

    if (halo) {
      const target = (active ? 3.4 : 2.4) * float;
      halo.scale.setScalar(THREE.MathUtils.damp(halo.scale.x, target, 5, delta));
      const material = halo.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.damp(
        material.opacity,
        active ? 0.3 : 0.12,
        5,
        delta,
      );
    }

    if (ring) {
      ring.rotation.z += delta * (active ? 1.2 : 0.35) * motion;
      ring.rotation.y += delta * 0.4 * motion;
    }
  });

  const handleOver = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation();
    useSceneStore.getState().hoverNode(node.id);
    setSceneHoverCursor(true);
  };

  const handleOut = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation();
    if (useSceneStore.getState().hoveredNodeId === node.id) {
      useSceneStore.getState().hoverNode(null);
    }
    setSceneHoverCursor(false);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>): void => {
    event.stopPropagation();
    useSceneStore.getState().selectNode(node.id);
    setSceneHoverCursor(false);
  };

  return (
    <group position={node.position}>
      <mesh
        ref={nodeRef}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <icosahedronGeometry args={[0.085, 1]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* 柔光光晕 */}
      <mesh ref={haloRef} scale={2.4}>
        <sphereGeometry args={[0.115, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.08}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 节点外环，悬停时加速旋转 */}
      <mesh ref={ringRef} rotation={[0.4, 0.2, 0]}>
        <ringGeometry args={[0.15, 0.162, 40]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export function NeuralGraph(): ReactElement {
  const groupRef = useRef<THREE.Group>(null);
  const accent = useSceneStore(
    (state) => SECTION_SCENE[state.activeSection].accent,
  );
  const graphIntensity = useSceneStore(
    (state) => SECTION_SCENE[state.activeSection].graphIntensity,
  );

  const edgeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(buildEdgeVertices(), 3),
    );
    return geometry;
  }, []);

  useEffect(() => () => edgeGeometry.dispose(), [edgeGeometry]);

  useFrame((state, delta) => {
    const { autoRotate, reducedMotion, pointer, scrollProgress } =
      useSceneStore.getState();
    const group = groupRef.current;
    if (!group) return;

    const motion = reducedMotion ? 0.15 : 1;
    if (autoRotate) {
      group.rotation.y += delta * 0.03 * motion;
    }
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      pointer.y * 0.035 * motion,
      1.4,
      delta,
    );
    group.position.x = THREE.MathUtils.damp(
      group.position.x,
      pointer.x * 0.06 * motion,
      1.4,
      delta,
    );
    group.position.z = scrollProgress * 0.4;

    const scan = state.clock.elapsedTime;
    group.position.y = Math.sin(scan * 0.32) * 0.05 * motion;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial
          color={accent}
          transparent
          opacity={0.1 + graphIntensity * 0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {SCENE_NODES.map((node) => (
        <GraphNode key={node.id} node={node} accent={accent} />
      ))}
    </group>
  );
}
