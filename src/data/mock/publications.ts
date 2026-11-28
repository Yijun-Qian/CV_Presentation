/**
 * 论文成果 Mock 数据
 * ------------------------------------------------------------
 * tags 会自动汇总为筛选标签；链接与状态均可按需扩展。
 * 真实信息替换时，建议保持 id 唯一。
 */
import type { Publication } from '@/types';

export const publications: Publication[] = [
  {
    id: 'pub-01',
    year: '2026',
    venue: 'Conference on Robot Learning',
    venueShort: 'CoRL',
    title:
      'Learning Dexterous Manipulation from Multimodal Human Demonstrations',
    authors: ['{{NAME}}', '{{CO_AUTHOR_1}}', '{{CO_AUTHOR_2}}', '{{ADVISOR}}'],
    tags: ['VLA', 'Perception'],
    status: 'published',
    highlight:
      '通过融合第一视角视频与触觉示教，将示教数据需求降低约 60%。',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/{{ARXIV_ID_01}}' },
      { label: 'Code', href: 'https://github.com/{{GITHUB_USERNAME}}/{{REPO_01}}' },
    ],
  },
  {
    id: 'pub-02',
    year: '2025',
    venue: 'Conference on Neural Information Processing Systems',
    venueShort: 'NeurIPS',
    title: 'Tactile-Conditioned Diffusion Policies for Contact-Rich Assembly',
    authors: ['{{CO_AUTHOR_1}}', '{{NAME}}', '{{CO_AUTHOR_3}}'],
    tags: ['Tactile', 'VLA'],
    status: 'published',
    highlight: '在精密装配任务上把平均插入误差控制在 0.4 mm 以内。',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/{{ARXIV_ID_02}}' },
      { label: 'Project', href: '{{PROJECT_PAGE_URL}}' },
    ],
  },
  {
    id: 'pub-03',
    year: '2025',
    venue: 'IEEE International Conference on Robotics and Automation',
    venueShort: 'ICRA',
    title:
      'Sim-to-Real Transfer of Whole-Body Skills via Adaptive Domain Randomization',
    authors: ['{{NAME}}', '{{CO_AUTHOR_2}}'],
    tags: ['Sim2Real'],
    status: 'published',
    highlight: '在四足平台上实现无需微调的零样本技能迁移。',
    links: [{ label: 'Paper', href: 'https://arxiv.org/abs/{{ARXIV_ID_03}}' }],
  },
  {
    id: 'pub-04',
    year: '2024',
    venue: 'Robotics: Science and Systems',
    venueShort: 'RSS',
    title: 'Predictive Shared Autonomy for Safe Human-Robot Collaboration',
    authors: ['{{CO_AUTHOR_4}}', '{{NAME}}'],
    tags: ['HRI'],
    status: 'published',
    highlight: '提出基于意图预测的共享控制框架，将协作中断率降低 45%。',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/{{ARXIV_ID_04}}' },
      { label: 'Video', href: '{{VIDEO_URL}}' },
    ],
  },
  {
    id: 'pub-05',
    year: '2024',
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems',
    venueShort: 'IROS',
    title:
      'A Unified Representation for Vision, Touch and Proprioception in Robotic Manipulation',
    authors: ['{{NAME}}', '{{CO_AUTHOR_1}}', '{{CO_AUTHOR_4}}'],
    tags: ['Perception', 'Tactile'],
    status: 'published',
    highlight: '用统一潜空间对齐三种模态，跨模态检索召回率达到 92%。',
    links: [{ label: 'Paper', href: 'https://arxiv.org/abs/{{ARXIV_ID_05}}' }],
  },
  {
    id: 'pub-06',
    year: '2026',
    venue: 'arXiv preprint',
    venueShort: 'arXiv',
    title:
      'Scaling Vision-Language-Action Models with Synthetic Embodied Data',
    authors: ['{{NAME}}', '{{CO_AUTHOR_3}}', '{{ADVISOR}}'],
    tags: ['VLA', 'Sim2Real'],
    status: 'preprint',
    highlight: '初步验证合成数据规模与下游操作成功率之间的幂律关系。',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/{{ARXIV_ID_06}}' },
    ],
  },
];
