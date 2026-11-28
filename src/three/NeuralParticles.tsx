/**
 * 粒子星云
 * ------------------------------------------------------------
 * 单个 Points + 自定义 ShaderMaterial：
 * - 顶点着色器负责闪烁与尺寸衰减，避免 CPU 逐粒子更新
 * - 粒子数量随 quality 档位收缩（high 2600 / medium 1500 / low 800）
 * - 只做整体旋转，不产生每帧的几何体上传
 */
import { useMemo, useRef } from 'react';
import type { ReactElement } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { QUALITY_PRESETS } from '@/config/sections';
import { useSceneStore } from '@/store';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.35 + aPhase);
    vAlpha = twinkle;
    vColor = aColor;
    gl_PointSize = uSize * aScale * uPixelRatio * (150.0 / max(0.001, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    if (distanceToCenter > 0.5) discard;
    float falloff = smoothstep(0.5, 0.0, distanceToCenter);
    float glow = pow(falloff, 2.2);
    gl_FragColor = vec4(vColor, glow * vAlpha * 0.72);
  }
`;

const PALETTE = [
  new THREE.Color('#7dd3fc'),
  new THREE.Color('#38bdf8'),
  new THREE.Color('#60a5fa'),
  new THREE.Color('#2563eb'),
  new THREE.Color('#a5b4fc'),
];

interface ParticleGeometry {
  positions: Float32Array;
  colors: Float32Array;
  scales: Float32Array;
  phases: Float32Array;
}

function buildParticleGeometry(count: number): ParticleGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    // 以球壳方式分布：中心留白给智能体本体，外围形成星云
    const radius = 4.1 + Math.pow(Math.random(), 0.65) * 8.2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const flatten = 0.55;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * flatten;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    scales[i] = 0.3 + Math.random() * 1.05;
    phases[i] = Math.random() * Math.PI * 2;
  }

  return { positions, colors, scales, phases };
}

export function NeuralParticles(): ReactElement {
  const groupRef = useRef<THREE.Group>(null);
  const quality = useSceneStore((state) => state.quality);
  const count = QUALITY_PRESETS[quality].particleCount;

  const { positions, colors, scales, phases } = useMemo(
    () => buildParticleGeometry(count),
    [count],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: 2.1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const { autoRotate, reducedMotion, pointer, scrollProgress, activeSection } =
      useSceneStore.getState();
    const group = groupRef.current;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();

    if (!group) return;

    const motionScale = reducedMotion ? 0.12 : 1;
    if (autoRotate) {
      group.rotation.y += delta * 0.022 * motionScale;
      group.rotation.x += delta * 0.004 * motionScale;
    }

    // 指针视差 + 滚动带来的轻微纵深变化
    const targetX = pointer.y * 0.05 * motionScale;
    const targetZ = scrollProgress * 0.9 + (activeSection === 'contact' ? 0.6 : 0);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 1.8, delta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 1.6, delta);
  });

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
