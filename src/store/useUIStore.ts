/**
 * 2D UI 全局状态（Zustand）
 * ------------------------------------------------------------
 * 负责导航抽屉、启动加载、内容筛选与 3D 控制台开合等纯界面状态，
 * 与 useSceneStore 分离，避免 3D 高频状态影响普通 UI 组件。
 */
import { create } from 'zustand';

interface UIState {
  /** 移动端导航抽屉 */
  mobileNavOpen: boolean;
  /** 启动进度 0 ~ 100 */
  bootProgress: number;
  /** 启动动画是否结束（结束后卸载加载层） */
  booted: boolean;
  /** 论文标签筛选，"all" 表示全部 */
  publicationTag: string;
  /** 右下角 3D 控制台是否展开 */
  consoleOpen: boolean;

  toggleMobileNav: () => void;
  closeMobileNav: () => void;
  setBootProgress: (value: number) => void;
  completeBoot: () => void;
  setPublicationTag: (tag: string) => void;
  toggleConsole: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  mobileNavOpen: false,
  bootProgress: 0,
  booted: false,
  publicationTag: 'all',
  consoleOpen: false,

  toggleMobileNav: () =>
    set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
  closeMobileNav: () => set({ mobileNavOpen: false }),
  setBootProgress: (value) =>
    set({ bootProgress: Math.min(100, Math.max(0, value)) }),
  completeBoot: () => set({ bootProgress: 100, booted: true }),
  setPublicationTag: (tag) => set({ publicationTag: tag }),
  toggleConsole: () => set((state) => ({ consoleOpen: !state.consoleOpen })),
}));
