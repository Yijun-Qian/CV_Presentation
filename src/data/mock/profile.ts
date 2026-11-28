/**
 * 个人信息 Mock 数据
 * ------------------------------------------------------------
 * ⚠️ 所有 `{{...}}` 均为语义化占位符，替换时保持花括号内的命名一致即可。
 * 其余文字为示例内容（mock），可直接改写为真实简介。
 */
import type { Profile } from '@/types';

export const profile: Profile = {
  name: '{{NAME}}',
  latinName: '{{LATIN_NAME}}',
  role: '具身智能研究者 · Embodied AI Researcher',
  affiliation: '{{AFFILIATION}}',
  lab: '{{LAB_NAME}}',
  location: '{{LOCATION}}',
  tagline: '让智能体在真实物理世界中感知、推理与行动。',
  bio: [
    '我关注具身智能（Embodied Intelligence）中的感知—决策闭环：让机器人在非结构化环境里理解多模态信号、形成可执行的策略，并在真实物理约束下持续学习。',
    '当前的研究兴趣集中在视觉—语言—动作模型、触觉与本体感知融合，以及从仿真到现实的策略迁移。以下文字与数据均为示例，可在 src/data/mock 中直接替换。',
  ],
  keywords: [
    '具身智能',
    '视觉-语言-动作模型',
    '多模态感知',
    '强化学习',
    'Sim2Real',
    '人机协同',
  ],
  researchPrinciples: [
    {
      id: 'principle-01',
      title: '物理世界优先',
      description:
        '研究问题来自真实机器人平台，评价指标以实机任务成功率、鲁棒性与安全性为准，而不是只停留在仿真榜单。',
    },
    {
      id: 'principle-02',
      title: '数据闭环',
      description:
        '让示教、仿真与在线交互形成持续的数据回流，把每一次失败都转化为下一轮策略改进的监督信号。',
    },
    {
      id: 'principle-03',
      title: '可解释与可干预',
      description:
        '在人机共享空间中，智能体的决策需要可追溯、可预测，并允许人类在关键节点安全接管。',
    },
  ],
  availability: ['博士后研究', '联合研究项目', '开源协作', '学术访问'],
  stats: [
    { label: '发表论文', value: '12', suffix: '篇' },
    { label: '开源项目', value: '06', suffix: '' },
    { label: '累计引用', value: '320', suffix: '+' },
    { label: '合作实验室', value: '04', suffix: '' },
  ],
  contacts: [
    {
      id: 'mail',
      label: 'Email',
      value: '{{EMAIL}}',
      href: 'mailto:{{EMAIL}}',
      icon: 'mail',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: '{{GITHUB_USERNAME}}',
      href: 'https://github.com/{{GITHUB_USERNAME}}',
      icon: 'github',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      value: '{{SCHOLAR_ID}}',
      href: 'https://scholar.google.com/citations?user={{SCHOLAR_ID}}',
      icon: 'scholar',
    },
    {
      id: 'cv',
      label: 'Curriculum Vitae',
      value: 'PDF · CV',
      href: '{{CV_URL}}',
      icon: 'cv',
    },
  ],
};
