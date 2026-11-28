/**
 * 个人信息
 * ------------------------------------------------------------
 * 姓名 / 学校 / 邮箱等未提供的字段统一写「敬请期待」，
 * 后续补充真实信息时直接改这里即可。
 */
import type { Profile } from '@/types';
// 直接引用仓库根目录 images/ 里的照片；Vite 构建时会输出到 dist/assets/ 并带 hash
import avatarImage from '../../../images/individual_photo.jpg';

export const profile: Profile = {
  name: '钱奕钧',
  latinName: 'Yijun QIAN',
  stage: '大二本科生',
  major: '生物科学（中外）',
  affiliation: '华中科技大学',
  lab: '敬请期待',
  location: '敬请期待',
  email: 'u202513355@hust.edu.cn',
  avatarUrl: avatarImage,
  tagline: '从生物科学出发，正在学习智能体如何感知世界、做出决策并采取行动。',
  bio: [
    '我是钱奕钧，华中科技大学大二本科生，专业为生物科学（中外）。我对具身智能（Embodied Intelligence）很感兴趣，尤其好奇生物体的感知—行动机制如何启发机器人在真实世界中的学习与决策。',
    '现阶段我主要在补充数学、编程与机器人相关基础，通过课程、文献阅读和仿真练习逐步理解具身智能系统。网站会持续更新，论文与项目成果将在有进展后补充。',
  ],
  keywords: [
    '具身智能',
    '机器人学习',
    '多模态感知',
    '强化学习',
    'Python',
    '生物科学',
  ],
  researchPrinciples: [
    {
      id: 'principle-01',
      title: '先补基础',
      description:
        '数学、编程与机器人学是理解具身智能的前提。现阶段先把基础打牢，再逐步进入具体问题。',
    },
    {
      id: 'principle-02',
      title: '动手验证',
      description:
        '看过的概念尽量用代码或仿真复现一次；哪怕只是很小的实验，也比停留在阅读更有帮助。',
    },
    {
      id: 'principle-03',
      title: '坦诚记录',
      description:
        '记录学到什么、卡在哪里、下一步准备怎么做。这个网站也是学习过程的一部分。',
    },
  ],
  availability: ['学习交流', '开源协作', '课程项目', '学术入门'],
  contacts: [
    {
      id: 'mail',
      label: 'Email',
      value: 'u202513355@hust.edu.cn',
      href: 'mailto:u202513355@hust.edu.cn',
      icon: 'mail',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Yijun-Qian',
      href: 'https://github.com/Yijun-Qian',
      icon: 'github',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      value: '敬请期待',
      href: '',
      icon: 'scholar',
    },
    {
      id: 'cv',
      label: 'Curriculum Vitae',
      value: '敬请期待',
      href: '',
      icon: 'cv',
    },
  ],
};
