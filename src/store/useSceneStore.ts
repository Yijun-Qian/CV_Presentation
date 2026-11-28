/**
 * 3D 场景全局状态（Zustand）
 * ------------------------------------------------------------
 * 设计要点：
 * 1. 高频数据（pointer / scrollProgress）也放在 store 中，
 *    但 3D 组件通过 `getState()` 在 useFrame 内读取，避免每帧触发 React 渲染。
 * 2. UI 与 3D 场景共享同一份 activeSection / hoveredNodeId / selectedNodeId，
 *    实现「导航 → 相机 → 高亮 → 详情面板」的完整联动。
 */
import { create } from 'zustand';
import type { PointerState, QualityLevel, SectionId } from '@/types';
import { pageIdFromPath } from '@/utils/navigation';

interface SceneState {
  /** 当前可视区块，由滚动观察器或导航点击写入 */
  activeSection: SectionId;
  /** 页面滚动进度 0 ~ 1 */
  scrollProgress: number;
  /** 3D 节点悬停状态 */
  hoveredNodeId: string | null;
  /** 3D 节点选中状态（详情面板） */
  selectedNodeId: string | null;
  /** 自动旋转总开关 */
  autoRotate: boolean;
  /** 后期处理（Bloom / DOF / Vignette）开关 */
  postprocessing: boolean;
  /** 地面网格开关 */
  showGrid: boolean;
  /** 渲染质量档位 */
  quality: QualityLevel;
  /** Canvas 是否已创建完成 */
  sceneReady: boolean;
  /** 归一化 + 像素坐标的指针位置 */
  pointer: PointerState;
  /** 系统是否开启「减少动态效果」 */
  reducedMotion: boolean;

  setActiveSection: (id: SectionId) => void;
  setScrollProgress: (value: number) => void;
  hoverNode: (id: string | null) => void;
  selectNode: (id: string | null) => void;
  clearSelection: () => void;
  toggleAutoRotate: () => void;
  togglePostprocessing: () => void;
  toggleGrid: () => void;
  setQuality: (quality: QualityLevel) => void;
  cycleQuality: () => void;
  markSceneReady: () => void;
  setPointer: (pointer: PointerState) => void;
  resetInteraction: () => void;
}

const QUALITY_ORDER: QualityLevel[] = ['high', 'medium', 'low'];

function detectInitialState(): {
  quality: QualityLevel;
  reducedMotion: boolean;
  pointer: PointerState;
} {
  const isBrowser = typeof window !== 'undefined';
  const reducedMotion = isBrowser
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  const isCoarsePointer = isBrowser
    ? window.matchMedia('(pointer: coarse)').matches
    : false;
  const isNarrow = isBrowser ? window.innerWidth < 768 : false;

  return {
    quality: isNarrow || isCoarsePointer ? 'medium' : 'high',
    reducedMotion,
    pointer: { x: 0, y: 0, clientX: 0, clientY: 0 },
  };
}

const initial = detectInitialState();

/** 首次加载时根据 pathname 确定场景页面，避免深链接先渲染 home 相机 */
function detectInitialSection(): SectionId {
  if (typeof window === 'undefined') return 'home';

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const pathname = window.location.pathname;
  const routePath =
    base && pathname.startsWith(base)
      ? pathname.slice(base.length) || '/'
      : pathname;

  return pageIdFromPath(routePath || '/') ?? 'home';
}

export const useSceneStore = create<SceneState>()((set) => ({
  activeSection: detectInitialSection(),
  scrollProgress: 0,
  hoveredNodeId: null,
  selectedNodeId: null,
  autoRotate: !initial.reducedMotion,
  postprocessing: true,
  showGrid: true,
  quality: initial.quality,
  sceneReady: false,
  pointer: initial.pointer,
  reducedMotion: initial.reducedMotion,

  setActiveSection: (id) => set({ activeSection: id }),
  setScrollProgress: (value) =>
    set({ scrollProgress: Math.min(1, Math.max(0, value)) }),
  hoverNode: (id) =>
    set((state) => (state.hoveredNodeId === id ? state : { hoveredNodeId: id })),
  selectNode: (id) => set({ selectedNodeId: id, hoveredNodeId: null }),
  clearSelection: () => set({ selectedNodeId: null }),
  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),
  togglePostprocessing: () =>
    set((state) => ({ postprocessing: !state.postprocessing })),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  setQuality: (quality) => set({ quality }),
  cycleQuality: () =>
    set((state) => {
      const next =
        QUALITY_ORDER[(QUALITY_ORDER.indexOf(state.quality) + 1) % QUALITY_ORDER.length];
      return { quality: next };
    }),
  markSceneReady: () => set({ sceneReady: true }),
  setPointer: (pointer) => set({ pointer }),
  resetInteraction: () =>
    set({
      hoveredNodeId: null,
      selectedNodeId: null,
      autoRotate: !initial.reducedMotion,
      postprocessing: true,
      quality: initial.quality,
    }),
}));
