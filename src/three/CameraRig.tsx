/**
 * 相机运镜
 * ------------------------------------------------------------
 * - 区块切换时朝 SECTION_SCENE 中定义的位姿平滑插值（阻尼）
 * - 鼠标位置产生轻微的视差偏移，增强空间感
 * - 移动端自动拉远相机，避免 3D 元素遮挡文字
 */
import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SECTION_SCENE } from '@/config/sections';
import { useSceneStore } from '@/store';

const desiredPosition = new THREE.Vector3();
const desiredTarget = new THREE.Vector3();
const pointerOffset = new THREE.Vector3();

export function CameraRig(): null {
  const { camera, size } = useThree();
  const currentTarget = useRef(new THREE.Vector3(0, 0.3, 0));

  useFrame((_state, delta) => {
    const { activeSection, pointer, reducedMotion } = useSceneStore.getState();
    const config = SECTION_SCENE[activeSection];
    const isNarrow = size.width < 768;
    const parallax = reducedMotion ? 0 : isNarrow ? 0.25 : 1;
    const distanceScale = isNarrow ? 2.1 : 1;

    desiredTarget.fromArray(config.target);
    desiredPosition
      .fromArray(config.camera)
      .sub(desiredTarget)
      .multiplyScalar(distanceScale)
      .add(desiredTarget)
      .add(
        pointerOffset.set(
          pointer.x * 0.55 * parallax,
          pointer.y * 0.28 * parallax,
          0,
        ),
      );

    const damp = THREE.MathUtils.damp;
    camera.position.x = damp(camera.position.x, desiredPosition.x, 2.6, delta);
    camera.position.y = damp(camera.position.y, desiredPosition.y, 2.6, delta);
    camera.position.z = damp(camera.position.z, desiredPosition.z, 2.6, delta);

    const target = currentTarget.current;
    target.x = damp(target.x, desiredTarget.x, 3.2, delta);
    target.y = damp(target.y, desiredTarget.y, 3.2, delta);
    target.z = damp(target.z, desiredTarget.z, 3.2, delta);
    camera.lookAt(target);
  });

  return null;
}
