/**
 * 后期处理
 * ------------------------------------------------------------
 * - Bloom：让蓝色发光体产生辉光
 * - DepthOfField：高质量档位下的景深，增强空间层次
 * - Vignette：暗角，把视线收拢到画面中心
 * 低质量档 / 关闭开关时完全不挂载 EffectComposer，节省 GPU。
 */
import type { ReactElement } from 'react';
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  Vignette,
} from '@react-three/postprocessing';
import { QUALITY_PRESETS } from '@/config/sections';
import { useSceneStore } from '@/store';

export function Effects(): ReactElement | null {
  const postprocessing = useSceneStore((state) => state.postprocessing);
  const quality = useSceneStore((state) => state.quality);
  const preset = QUALITY_PRESETS[quality];

  if (!postprocessing || !preset.postprocessing) return null;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        intensity={0.68}
        luminanceThreshold={0.26}
        luminanceSmoothing={0.3}
        mipmapBlur
        radius={0.62}
      />
      {preset.depthOfField ? (
        <DepthOfField
          worldFocusDistance={9.2}
          worldFocusRange={8}
          bokehScale={1.5}
          resolutionScale={0.5}
        />
      ) : null}
      <Vignette offset={0.22} darkness={0.82} />
    </EffectComposer>
  );
}
