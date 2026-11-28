/**
 * 3D 神经图 Mock 数据
 * ------------------------------------------------------------
 * 节点坐标位于以场景原点为中心的局部空间（单位约等于 1 米）。
 * 这些节点会被渲染成可悬停 / 可点击的蓝色发光节点，
 * 并与 Zustand 中的 hoveredNodeId / selectedNodeId 联动。
 */
import type { SceneEdge, SceneNode } from '@/types';

/**
 * 场景中央的抽象智能体本体。
 * 单独导出，以便 3D 核心模型与详情面板共用同一份描述。
 */
export const AGENT_CORE_NODE: SceneNode = {
  id: 'agent-core',
  label: '具身智能中枢',
  code: 'AGENT-CORE',
  kind: 'core',
  position: [0, 0, 0],
  description:
    '抽象智能体中枢：把感知、记忆与策略网络聚合为一个可交互的线框实体，所有神经节点围绕它组织。',
  metrics: [
    { label: '运行状态', value: 'ONLINE' },
    { label: '活动节点', value: '06' },
  ],
};

export const SCENE_NODES: SceneNode[] = [
  {
    id: 'vision',
    label: '视觉感知单元',
    code: 'VIS-01',
    kind: 'sensor',
    position: [-2.15, 1.05, 0.35],
    description:
      '以事件相机与 RGB-D 融合的方式获取环境几何信息，为上层策略提供低延迟的视觉表征。',
    metrics: [
      { label: '输入分辨率', value: '1280 × 720' },
      { label: '处理延迟', value: '11 ms' },
    ],
  },
  {
    id: 'tactile',
    label: '触觉阵列',
    code: 'TAC-02',
    kind: 'sensor',
    position: [1.85, 1.5, -0.45],
    description:
      '高密度触觉传感器阵列，用于捕捉接触位置、法向力与滑移，支撑接触丰富的精细操作。',
    metrics: [
      { label: '阵列密度', value: '16 × 16' },
      { label: '采样率', value: '1 kHz' },
    ],
  },
  {
    id: 'policy',
    label: 'VLA 策略网络',
    code: 'POLICY-NET',
    kind: 'compute',
    position: [2.45, -0.1, 0.5],
    description:
      '将语言指令、视觉观测与本体状态映射为动作序列的核心策略网络，支持长程任务分解。',
    metrics: [
      { label: '参数量', value: '3.2 B' },
      { label: '推理频率', value: '30 Hz' },
    ],
  },
  {
    id: 'memory',
    label: '经验记忆库',
    code: 'MEM-04',
    kind: 'memory',
    position: [-1.95, -1.05, 0.75],
    description:
      '存储历史轨迹、失败案例与人类示教片段，为检索增强的策略决策提供上下文。',
    metrics: [
      { label: '轨迹容量', value: '120 K' },
      { label: '检索延迟', value: '6 ms' },
    ],
  },
  {
    id: 'actuator',
    label: '运动执行器',
    code: 'ACT-05',
    kind: 'actuator',
    position: [0.65, -2.05, 0.25],
    description:
      '负责把抽象动作令牌转换为关节级控制指令，并叠加柔顺控制以保证物理安全。',
    metrics: [
      { label: '控制频率', value: '1 kHz' },
      { label: '自由度', value: '14 DoF' },
    ],
  },
  {
    id: 'sim',
    label: '仿真训练场',
    code: 'SIM-06',
    kind: 'compute',
    position: [-0.35, 2.25, -0.85],
    description:
      '大规模并行仿真环境，负责策略预训练、域随机化与安全边界内的离线评测。',
    metrics: [
      { label: '并行环境', value: '4096' },
      { label: '实机转化率', value: '86%' },
    ],
  },
];

export const SCENE_EDGES: SceneEdge[] = [
  { from: 'vision', to: 'policy' },
  { from: 'tactile', to: 'policy' },
  { from: 'memory', to: 'policy' },
  { from: 'policy', to: 'actuator' },
  { from: 'sim', to: 'policy' },
  { from: 'sim', to: 'vision' },
  { from: 'vision', to: 'memory' },
  { from: 'tactile', to: 'memory' },
];
