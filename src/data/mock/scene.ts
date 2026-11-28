/**
 * 3D 概念图节点数据
 * ------------------------------------------------------------
 * 这些节点是「具身智能系统」的概念示意，不代表已经完成的系统指标。
 * 节点会被渲染成可悬停 / 可点击的蓝色发光节点，
 * 并与 Zustand 中的 hoveredNodeId / selectedNodeId 联动。
 */
import type { SceneEdge, SceneNode } from '@/types';

/** 场景中央的抽象学习者 */
export const AGENT_CORE_NODE: SceneNode = {
  id: 'agent-core',
  label: '学习中的人',
  code: 'AGENT-CORE',
  kind: 'core',
  position: [0, 0, 0],
  description:
    '一个抽象的学习者：把感知、知识、策略与行动连接起来。它也是这个网站对具身智能的视觉隐喻——从好奇出发，逐步理解系统如何运作。',
  metrics: [
    { label: '当前阶段', value: '大二' },
    { label: '状态', value: '学习中' },
  ],
};

export const SCENE_NODES: SceneNode[] = [
  {
    id: 'vision',
    label: '视觉感知',
    code: 'VIS-01',
    kind: 'sensor',
    position: [-2.15, 1.05, 0.35],
    description:
      '了解相机成像、特征提取与视觉表征的基础，作为理解具身感知的起点。',
    metrics: [
      { label: '学习内容', value: '视觉基础' },
      { label: '状态', value: '进行中' },
    ],
  },
  {
    id: 'tactile',
    label: '触觉与本体感知',
    code: 'TAC-02',
    kind: 'sensor',
    position: [1.85, 1.5, -0.45],
    description:
      '关注触觉阵列与关节本体感觉如何提供接触信息，帮助机器人理解自己与物体的关系。',
    metrics: [
      { label: '关注点', value: '接触感知' },
      { label: '状态', value: '了解中' },
    ],
  },
  {
    id: 'policy',
    label: '策略学习',
    code: 'POLICY',
    kind: 'compute',
    position: [2.45, -0.1, 0.5],
    description:
      '学习模仿学习、强化学习与 VLA 策略的基本框架，尝试理解观测如何被映射为动作。',
    metrics: [
      { label: '学习内容', value: '模仿 / 强化' },
      { label: '状态', value: '入门' },
    ],
  },
  {
    id: 'memory',
    label: '知识与经验',
    code: 'MEM-04',
    kind: 'memory',
    position: [-1.95, -1.05, 0.75],
    description:
      '整理课程笔记、论文阅读与实验记录，形成可检索的个人知识库，方便持续复盘。',
    metrics: [
      { label: '载体', value: '笔记 / 代码' },
      { label: '状态', value: '整理中' },
    ],
  },
  {
    id: 'actuator',
    label: '机器人平台',
    code: 'ACT-05',
    kind: 'actuator',
    position: [0.65, -2.05, 0.25],
    description:
      '了解机械臂、移动机器人与仿真平台的组成，为后续动手实验和课程项目做准备。',
    metrics: [
      { label: '关注点', value: '机械臂 / 仿真' },
      { label: '状态', value: '了解中' },
    ],
  },
  {
    id: 'sim',
    label: '仿真实验',
    code: 'SIM-06',
    kind: 'compute',
    position: [-0.35, 2.25, -0.85],
    description:
      '使用 MuJoCo / Isaac Sim 等仿真环境做入门实验，理解物理引擎、任务设计与评价指标。',
    metrics: [
      { label: '工具', value: 'MuJoCo / Isaac' },
      { label: '状态', value: '入门' },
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
