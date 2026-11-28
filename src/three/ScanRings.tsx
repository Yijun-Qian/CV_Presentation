/**
 * 地面扫描波纹
 * ------------------------------------------------------------
 * 三组环形网格从中心向外扩散，模拟雷达 / 传感器扫描，
 * 动画完全由 useFrame 驱动，不触发 React 渲染。
 */
import { useRef } from 'react';
import type { ReactElement } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const RING_COUNT = 3;

export function ScanRings(): ReactElement {
  const ringsRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    ringsRef.current.forEach((ring, index) => {
      if (!ring) return;
      const progress = (time * 0.16 + index / RING_COUNT) % 1;
      const scale = 0.55 + progress * 3.6;
      ring.scale.setScalar(scale);
      const material = ring.material as THREE.MeshBasicMaterial;
      material.opacity = (1 - progress) ** 2 * 0.32;
    });
  });

  return (
    <group position={[0, -2.43, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {Array.from({ length: RING_COUNT }, (_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            ringsRef.current[index] = mesh;
          }}
        >
          <ringGeometry args={[0.92, 0.965, 96]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}
