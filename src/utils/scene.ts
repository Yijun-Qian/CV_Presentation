/** 3D 场景的数据派生工具（节点索引、连线坐标、配色） */
import { AGENT_CORE_NODE, SCENE_EDGES, SCENE_NODES } from '@/data/mock';
import type { SceneNode, SceneNodeKind } from '@/types';

export const SCENE_NODE_MAP: Map<string, SceneNode> = new Map(
  [...SCENE_NODES, AGENT_CORE_NODE].map((node) => [node.id, node]),
);

/** 节点类型主色 */
export const NODE_KIND_COLOR: Record<SceneNodeKind, string> = {
  core: '#7dd3fc',
  sensor: '#38bdf8',
  compute: '#60a5fa',
  memory: '#818cf8',
  actuator: '#22d3ee',
};

/** 节点类型中文名，用于详情面板 */
export const NODE_KIND_LABEL: Record<SceneNodeKind, string> = {
  core: '中枢智能体',
  sensor: '感知单元',
  compute: '计算单元',
  memory: '记忆单元',
  actuator: '执行单元',
};

/** 把连线展开成 [x1,y1,z1, x2,y2,z2, ...] 的线段顶点数组 */
export function buildEdgeVertices(): Float32Array {
  const vertices: number[] = [];
  for (const edge of SCENE_EDGES) {
    const from = SCENE_NODE_MAP.get(edge.from);
    const to = SCENE_NODE_MAP.get(edge.to);
    if (!from || !to) continue;
    vertices.push(...from.position, ...to.position);
  }
  return new Float32Array(vertices);
}

/** 查询单个节点，供详情面板使用 */
export function getSceneNode(id: string | null): SceneNode | null {
  if (!id) return null;
  return SCENE_NODE_MAP.get(id) ?? null;
}
