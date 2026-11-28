/**
 * 项目经历 Mock 数据
 */
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'proj-01',
    code: 'P-01',
    title: '具身操作实验平台',
    description:
      '搭建软硬件一体的双臂操作实验平台，统一数据采集、策略训练与实机评测流程，支撑实验室日常实验。',
    role: '研究负责人',
    period: '2025 — 至今',
    stack: ['PyTorch', 'Isaac Sim', 'ROS 2', 'C++'],
    status: 'active',
    metrics: [
      { label: '接入设备', value: '12' },
      { label: '日均轨迹', value: '8.6 K' },
    ],
    link: '{{PROJECT_URL_01}}',
  },
  {
    id: 'proj-02',
    code: 'P-02',
    title: '多模态触觉数据手套',
    description:
      '自研低成本触觉采集手套，同步记录压力、惯性测量与第一视角视频，用于人类示教数据规模化收集。',
    role: '核心开发',
    period: '2024 — 2025',
    stack: ['STM32', 'KiCad', 'Python', 'WebSocket'],
    status: 'prototype',
    metrics: [
      { label: '采样精度', value: '12 bit' },
      { label: '续航时长', value: '6 h' },
    ],
    link: '{{PROJECT_URL_02}}',
  },
  {
    id: 'proj-03',
    code: 'P-03',
    title: 'VLA 策略评测基准',
    description:
      '面向长程操作任务的评测基准与可视化看板，覆盖成功率、泛化性与人机干预频率三类指标。',
    role: '维护者',
    period: '2024 — 至今',
    stack: ['TypeScript', 'React', 'FastAPI', 'Docker'],
    status: 'active',
    metrics: [
      { label: '评测任务', value: '48' },
      { label: '基线模型', value: '09' },
    ],
    link: '{{PROJECT_URL_03}}',
  },
];
