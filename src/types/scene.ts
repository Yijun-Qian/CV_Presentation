/**
 * 3D 场景层的类型定义
 * ------------------------------------------------------------
 * 场景节点（SceneNode）同时被 3D 神经图、悬停提示与详情面板复用，
 * 保证「一份数据，多处联动」。
 */
import type { SectionId } from './content';

/** 渲染质量档位，决定粒子数量、DPR 与后期处理开销 */
export type QualityLevel = 'high' | 'medium' | 'low';

/** 3D 节点类型，用于配色与图标区分 */
export type SceneNodeKind =
  | 'core'
  | 'sensor'
  | 'compute'
  | 'memory'
  | 'actuator';

export interface SceneMetric {
  label: string;
  value: string;
}

/** 可交互的 3D 节点 */
export interface SceneNode {
  id: string;
  label: string;
  /** 英文短名，HUD 中使用 */
  code: string;
  kind: SceneNodeKind;
  position: [number, number, number];
  description: string;
  metrics: SceneMetric[];
}

/** 神经节点之间的连线 */
export interface SceneEdge {
  from: string;
  to: string;
}

/** 每个导航区块对应的相机 / 场景参数 */
export interface SectionSceneConfig {
  id: SectionId;
  /** 相机位置 */
  camera: [number, number, number];
  /** 相机注视点 */
  target: [number, number, number];
  /** 强调色（场景与 UI 同步） */
  accent: string;
  /** 自动旋转速度倍率 */
  rotation: number;
  /** 神经图透明度 / 活跃度 */
  graphIntensity: number;
}

/** 全局指针状态（归一化坐标 + 视口像素坐标） */
export interface PointerState {
  /** -1 ~ 1，用于 3D 视差 */
  x: number;
  y: number;
  /** 视口像素坐标，用于 2D 悬浮提示定位 */
  clientX: number;
  clientY: number;
}
