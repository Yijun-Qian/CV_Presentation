/**
 * 深空渐变背景球
 * ------------------------------------------------------------
 * 比纯色 clearColor 更有空间纵深，且成本极低（单个背景球 + 渐变 shader）。
 */
import type { ReactElement } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vPosition;

  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vPosition;

  void main() {
    float height = normalize(vPosition).y * 0.5 + 0.5;
    vec3 bottom = vec3(0.008, 0.016, 0.035);
    vec3 middle = vec3(0.016, 0.047, 0.098);
    vec3 top = vec3(0.027, 0.086, 0.176);
    vec3 color = mix(bottom, middle, smoothstep(0.0, 0.55, height));
    color = mix(color, top, smoothstep(0.5, 1.0, height));
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function SceneBackdrop(): ReactElement {
  return (
    <mesh renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[42, 32, 32]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        side={THREE.BackSide}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
