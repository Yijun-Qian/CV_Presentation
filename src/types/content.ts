/**
 * 内容层类型定义
 * ------------------------------------------------------------
 * 站点内所有可替换的展示内容都遵循这里的类型约束，
 * 后续只需修改 `src/data/mock/*`，UI 与 3D 场景会自动同步。
 */

/** 页面 ID（与路由、导航项、3D 相机配置一一对应） */
export type SectionId =
  | 'home'
  | 'about'
  | 'research'
  | 'publications'
  | 'projects'
  | 'contact';

/** 顶部导航项 / 页面元信息 */
export interface NavItem {
  id: SectionId;
  /** 中文短标签 */
  label: string;
  /** 英文标签，用于 HUD / 导航副标题 */
  en: string;
  /** 序号，如 "01" */
  index: string;
  /** 首页入口卡片使用的一句话简介 */
  summary: string;
}

/** 研究原则（简介页） */
export interface ResearchPrinciple {
  id: string;
  title: string;
  description: string;
}

/** 研究流程步骤（研究页） */
export interface ResearchPipelineStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

/** 社交 / 联系入口 */
export type ContactIcon =
  | 'mail'
  | 'github'
  | 'scholar'
  | 'linkedin'
  | 'cv';

export interface ContactLink {
  id: string;
  label: string;
  /** 展示值，例如邮箱地址或用户名占位符 */
  value: string;
  href: string;
  icon: ContactIcon;
}

/** 个人信息（真实信息 + 待补充字段） */
export interface Profile {
  /** 姓名 */
  name: string;
  /** 英文名 / 拼音 */
  latinName: string;
  /** 当前阶段，如「大二本科生」 */
  stage: string;
  /** 专业背景 */
  major: string;
  /** 单位 / 学校 */
  affiliation: string;
  /** 实验室；未提供时显示「敬请期待」 */
  lab: string;
  /** 所在地；未提供时显示「敬请期待」 */
  location: string;
  /** 邮箱 */
  email: string;
  /** 个人照片（Vite 资源导入后的 URL） */
  avatarUrl: string;
  tagline: string;
  bio: string[];
  keywords: string[];
  /** 学习 / 研究原则（关于页） */
  researchPrinciples: ResearchPrinciple[];
  /** 开放的合作形式（联系页） */
  availability: string[];
  contacts: ContactLink[];
}

/** 研究方向的图标标识（映射到本地内联 SVG） */
export type ResearchIcon =
  | 'perception'
  | 'control'
  | 'learning'
  | 'collaboration';

export interface ResearchMetric {
  label: string;
  value: string;
}

export interface ResearchDirection {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  metrics: ResearchMetric[];
  icon: ResearchIcon;
}

/** 论文状态 */
export type PublicationStatus = 'published' | 'preprint' | 'under-review';

export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  year: string;
  venue: string;
  venueShort: string;
  title: string;
  authors: string[];
  tags: string[];
  status: PublicationStatus;
  /** 一句话贡献摘要（可选） */
  highlight?: string;
  links: PublicationLink[];
}

/** 项目状态 */
export type ProjectStatus = 'active' | 'prototype' | 'archived';

export interface Project {
  id: string;
  code: string;
  title: string;
  description: string;
  role: string;
  period: string;
  stack: string[];
  status: ProjectStatus;
  metrics: ResearchMetric[];
  /** 项目主页 / 仓库链接（占位符亦可） */
  link: string;
}
