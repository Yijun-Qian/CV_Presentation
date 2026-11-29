/**
 * 首页六个页面入口
 * ------------------------------------------------------------
 * 不使用顶部导航栏，而是把 6 个页面入口固定在线框球周围的六个方位上。
 * 标签通过 drei Html 渲染为真实链接，点击后走 React Router。
 */
import { useMemo } from 'react';
import type { ReactElement } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { NAV_ITEMS } from '@/config/sections';
import type { SectionId } from '@/types';
import { cx } from '@/utils/format';
import { browserPath, navigateToPage } from '@/utils/navigation';

const POSITIONS: Record<SectionId, [number, number, number]> = {
  home: [0, 2.45, 0.5],
  about: [-1.95, 1.2, 0.5],
  research: [1.95, 1.2, 0.5],
  publications: [2.15, -1.2, 0.5],
  projects: [-2.15, -1.2, 0.5],
  contact: [0, -2.5, 0.5],
};

export function HomeNav(): ReactElement {
  const spokes = useMemo(() => {
    const points: number[] = [];
    Object.values(POSITIONS).forEach((position) => {
      points.push(0, 0, 0, position[0] * 0.72, position[1] * 0.72, position[2]);
    });
    return new Float32Array(points);
  }, []);

  return (
    <group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[spokes, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {NAV_ITEMS.map((item) => {
        const position = POSITIONS[item.id];
        return (
          <group key={item.id} position={position}>
            <mesh>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshBasicMaterial color="#7dd3fc" />
            </mesh>
            <mesh scale={2.6}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshBasicMaterial
                color="#38bdf8"
                transparent
                opacity={0.16}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>

            <Html
              center
              zIndexRange={[20, 0]}
              className="home-nav-anchor"
            >
              {/* Html 使用独立 portal，无法读取 Router context，因此通过全局 navigate 走 SPA */}
              <a
                href={browserPath(item.id)}
                aria-current={item.id === 'home' ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToPage(item.id);
                }}
                className={cx(
                  'home-nav-link',
                  item.id === 'home' && 'is-current',
                )}
              >
                <span className="home-nav-link__index">{item.index}</span>
                <span className="home-nav-link__body">
                  <span className="home-nav-link__label">{item.label}</span>
                  <span className="home-nav-link__en">{item.en}</span>
                </span>
              </a>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
