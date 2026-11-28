/**
 * 研究兴趣 / 学习路线
 * ------------------------------------------------------------
 * 目前是入门阶段的兴趣方向，不代表已完成的研究成果。
 * 每个方向对应一张卡片，并可在 3D 神经图中被强调。
 */
import type { ResearchDirection, ResearchPipelineStep } from '@/types';

/** 学习闭环：从补基础到记录复盘 */
export const researchPipeline: ResearchPipelineStep[] = [
  {
    id: 'pipeline-01',
    step: 'STEP 01',
    title: '补基础',
    description:
      '从数学、Python 编程与机器人学导论开始，建立理解具身智能所需的基础概念。',
  },
  {
    id: 'pipeline-02',
    step: 'STEP 02',
    title: '读文献',
    description:
      '阅读具身智能、机器人学习与多模态感知的综述和经典论文，整理问题与方法脉络。',
  },
  {
    id: 'pipeline-03',
    step: 'STEP 03',
    title: '做实验',
    description:
      '在仿真环境中复现简单任务，尝试把学到的概念写成可运行的最小示例。',
  },
  {
    id: 'pipeline-04',
    step: 'STEP 04',
    title: '写记录',
    description:
      '记录实验现象、失败原因与下一步计划，让学习过程可复盘，也方便之后补充成果。',
  },
];

export const researchDirections: ResearchDirection[] = [
  {
    id: 'perception',
    code: 'R-01',
    title: '具身智能与机器人学习',
    subtitle: 'Embodied AI & Robot Learning',
    description:
      '我希望理解智能体如何通过感知与行动在物理世界中学习。目前从模仿学习、强化学习的基础概念入手，尝试在仿真环境中复现简单任务。',
    keywords: ['模仿学习', '强化学习', '仿真练习'],
    metrics: [
      { label: '当前阶段', value: '入门' },
      { label: '关注问题', value: '感知—行动' },
    ],
    icon: 'perception',
  },
  {
    id: 'vla',
    code: 'R-02',
    title: '视觉-语言-动作模型',
    subtitle: 'Vision-Language-Action Models',
    description:
      '对 VLA 模型如何把语言指令、视觉观测与机器人动作对齐很感兴趣，正在阅读相关综述与开源实现，理解其基本结构。',
    keywords: ['VLA', '多模态', '指令跟随'],
    metrics: [
      { label: '当前进度', value: '文献阅读' },
      { label: '下一步', value: '仿真复现' },
    ],
    icon: 'control',
  },
  {
    id: 'sim2real',
    code: 'R-03',
    title: '仿真与真实世界',
    subtitle: 'Simulation & Sim-to-Real',
    description:
      '想了解仿真环境如何帮助机器人学习，以及仿真中习得的策略在真实世界中会遇到哪些差距。现阶段以熟悉物理引擎和任务设计为主。',
    keywords: ['MuJoCo', 'Isaac Sim', 'Sim2Real'],
    metrics: [
      { label: '学习方式', value: '仿真练习' },
      { label: '关注点', value: '虚实差距' },
    ],
    icon: 'learning',
  },
  {
    id: 'hri',
    code: 'R-04',
    title: '人机协同与安全',
    subtitle: 'Human-Robot Collaboration',
    description:
      '关注机器人在与人共享空间时的安全与可解释性，希望从人机交互、意图理解与安全约束的基础知识开始了解。',
    keywords: ['人机交互', '安全约束', '可解释性'],
    metrics: [
      { label: '学习阶段', value: '概念' },
      { label: '关注重点', value: '安全 / 可解释' },
    ],
    icon: 'collaboration',
  },
];
