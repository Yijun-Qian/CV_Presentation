/**
 * 研究方向 Mock 数据
 * ------------------------------------------------------------
 * 每个方向对应一张研究卡片，并可在 3D 神经图中被强调。
 * 新增方向时同步补充 `sceneNodes` / `sceneEdges` 即可获得 3D 节点。
 */
import type { ResearchDirection, ResearchPipelineStep } from '@/types';

/** 研究流程：从问题定义到实机部署的四个阶段 */
export const researchPipeline: ResearchPipelineStep[] = [
  {
    id: 'pipeline-01',
    step: 'STEP 01',
    title: '问题建模',
    description:
      '把真实任务拆解为可观测状态、动作空间与评价指标，明确失败边界与安全约束。',
  },
  {
    id: 'pipeline-02',
    step: 'STEP 02',
    title: '多模态数据',
    description:
      '同步采集视觉、触觉、本体状态与人类示教，构建可检索、可复用的数据闭环。',
  },
  {
    id: 'pipeline-03',
    step: 'STEP 03',
    title: '策略学习',
    description:
      '在仿真中大规模预训练，结合离线数据与在线交互持续微调策略网络。',
  },
  {
    id: 'pipeline-04',
    step: 'STEP 04',
    title: '实机验证',
    description:
      '在真实机器人上评估成功率、泛化性与人机干预频率，并回流失败案例。',
  },
];

export const researchDirections: ResearchDirection[] = [
  {
    id: 'perception',
    code: 'R-01',
    title: '多模态具身感知',
    subtitle: 'Multimodal Embodied Perception',
    description:
      '融合视觉、触觉与本体感知信号，构建面向真实操作任务的统一表征，让智能体在遮挡、光照变化与接触不确定性下仍能稳定理解环境。',
    keywords: ['触觉融合', '主动感知', '统一表征'],
    metrics: [
      { label: '融合模态', value: '06' },
      { label: '推理频率', value: '120 Hz' },
    ],
    icon: 'perception',
  },
  {
    id: 'vla',
    code: 'R-02',
    title: '视觉-语言-动作策略',
    subtitle: 'Vision-Language-Action Policies',
    description:
      '研究把自然语言指令、视觉观测与低层动作空间对齐的端到端策略，探索数据高效的预训练与跨任务泛化能力。',
    keywords: ['VLA', '指令跟随', '长程任务'],
    metrics: [
      { label: '动作维度', value: '14 DoF' },
      { label: '任务泛化', value: '+38%' },
    ],
    icon: 'control',
  },
  {
    id: 'sim2real',
    code: 'R-03',
    title: '仿真到现实迁移',
    subtitle: 'Sim-to-Real Transfer',
    description:
      '通过域随机化、可微仿真与在线自适应缩小虚实差距，把大规模仿真中习得的技能可靠地部署到真实机器人平台。',
    keywords: ['域随机化', '可微仿真', '在线自适应'],
    metrics: [
      { label: '迁移成功率', value: '86%' },
      { label: '并行环境', value: '4K' },
    ],
    icon: 'learning',
  },
  {
    id: 'hri',
    code: 'R-04',
    title: '人机协同与安全',
    subtitle: 'Human-Robot Collaboration',
    description:
      '面向共享工作空间的人机协作，研究意图预测、可解释决策与安全约束下的运动规划，让机器人行为可预期、可干预。',
    keywords: ['意图预测', '安全约束', '可解释性'],
    metrics: [
      { label: '响应延迟', value: '< 80 ms' },
      { label: '安全干预', value: '3 层' },
    ],
    icon: 'collaboration',
  },
];
