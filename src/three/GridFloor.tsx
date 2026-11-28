/**
 * 空间网格地面（drei Grid）
 * ------------------------------------------------------------
 * 用无限网格营造「实验场」的空间感，随距离淡出，性能开销很低。
 * 可通过右下角 3D 控制台关闭。
 */
import type { ReactElement } from 'react';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';

export function GridFloor(): ReactElement {
  return (
    <Grid
      position={[0, -2.45, 0]}
      args={[48, 48]}
      cellSize={0.55}
      cellThickness={0.45}
      cellColor="#0b2a4a"
      sectionSize={2.75}
      sectionThickness={1.1}
      sectionColor="#1d4ed8"
      fadeDistance={32}
      fadeStrength={1.4}
      infiniteGrid
      followCamera={false}
      side={THREE.DoubleSide}
    />
  );
}
