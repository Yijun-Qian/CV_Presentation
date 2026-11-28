import type { ReactNode } from 'react';
import { useSceneStore } from '@/store';
import { getSceneNode, NODE_KIND_COLOR } from '@/utils/scene';

/** 跟随光标的 3D 节点名称提示（触屏设备由 CSS 隐藏） */
export function SceneTooltip(): ReactNode {
  const hoveredNodeId = useSceneStore((state) => state.hoveredNodeId);
  const pointer = useSceneStore((state) => state.pointer);
  const node = getSceneNode(hoveredNodeId);

  if (!node) return null;
  const color = NODE_KIND_COLOR[node.kind];
  // 靠近视口边缘时向内收，避免提示被裁切
  const offsetX = Math.min(pointer.clientX + 22, window.innerWidth - 240);
  const offsetY = Math.min(pointer.clientY + 18, window.innerHeight - 56);

  return (
    <div
      className="scene-tooltip"
      style={{
        transform: `translate3d(${Math.max(16, offsetX)}px, ${Math.max(16, offsetY)}px, 0)`,
      }}
      aria-hidden="true"
    >
      <span className="scene-tooltip__dot" style={{ background: color }} />
      <span className="scene-tooltip__code">{node.code}</span>
      <span className="scene-tooltip__label">{node.label}</span>
      <span className="scene-tooltip__action">点击查看</span>
    </div>
  );
}
