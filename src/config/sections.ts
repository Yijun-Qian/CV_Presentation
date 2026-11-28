/**
 * 站点级配置：导航结构 + 每个区块对应的 3D 场景参数。
 * 新增/调整区块时，优先修改这里，而不是散落在组件里。
 */
import type { NavItem, SectionId, SectionSceneConfig } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: '首页',
    en: 'HOME',
    index: '01',
    summary: '大二本科生，生物科学背景，关注具身智能。',
  },
  {
    id: 'about',
    label: '简介',
    en: 'ABOUT',
    index: '02',
    summary: '个人背景、学习原则与当前关注。',
  },
  {
    id: 'research',
    label: '研究',
    en: 'RESEARCH',
    index: '03',
    summary: '具身智能相关的学习兴趣与入门路线。',
  },
  {
    id: 'publications',
    label: '成果',
    en: 'PUBLICATIONS',
    index: '04',
    summary: '论文与预印本筹备中，敬请期待。',
  },
  {
    id: 'projects',
    label: '项目',
    en: 'PROJECTS',
    index: '05',
    summary: '课程与个人实践记录，敬请期待。',
  },
  {
    id: 'contact',
    label: '联系',
    en: 'CONTACT',
    index: '06',
    summary: '联系方式补充中，可先查看 GitHub。',
  },
];

/**
 * 每个区块的相机位姿与场景强调色。
 * CameraRig 会在区块切换时平滑插值到对应参数。
 */
export const SECTION_SCENE: Record<SectionId, SectionSceneConfig> = {
  home: {
    id: 'home',
    camera: [0.2, 1.2, 9.7],
    target: [-2.3, 0.35, 0],
    accent: '#38bdf8',
    rotation: 1,
    graphIntensity: 0.55,
  },
  about: {
    id: 'about',
    camera: [-3.6, 1.55, 8.6],
    target: [-2.2, 0.45, 0],
    accent: '#60a5fa',
    rotation: 0.8,
    graphIntensity: 0.7,
  },
  research: {
    id: 'research',
    camera: [3.5, 1.35, 8.3],
    target: [2.0, 0.3, 0],
    accent: '#22d3ee',
    rotation: 1.15,
    graphIntensity: 0.9,
  },
  publications: {
    id: 'publications',
    camera: [0, 2.65, 7.9],
    target: [0, 1.15, 0],
    accent: '#818cf8',
    rotation: 0.65,
    graphIntensity: 0.65,
  },
  projects: {
    id: 'projects',
    camera: [-2.7, 1.9, 8.1],
    target: [-1.6, 0.6, 0],
    accent: '#0ea5e9',
    rotation: 0.9,
    graphIntensity: 0.8,
  },
  contact: {
    id: 'contact',
    camera: [0, 0.85, 10.9],
    target: [0, 0.45, 0],
    accent: '#7dd3fc',
    rotation: 0.55,
    graphIntensity: 0.45,
  },
};

/** 粒子 / 实例数量按设备档位收缩，移动端与低端设备优先保证帧率 */
export const QUALITY_PRESETS = {
  high: {
    particleCount: 2200,
    nodeDetail: 1,
    dpr: [1, 2] as [number, number],
    postprocessing: true,
    depthOfField: true,
  },
  medium: {
    particleCount: 1500,
    nodeDetail: 0,
    dpr: [1, 1.6] as [number, number],
    postprocessing: true,
    depthOfField: false,
  },
  low: {
    particleCount: 800,
    nodeDetail: 0,
    dpr: [0.8, 1.2] as [number, number],
    postprocessing: false,
    depthOfField: false,
  },
} as const;
