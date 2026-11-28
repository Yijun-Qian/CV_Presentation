/**
 * 路由 → 全局状态同步
 * ------------------------------------------------------------
 * - 根据 pathname 更新 3D 场景的 activeSection（相机运镜 / 强调色）
 * - 切换页面时清理悬停与选中状态、关闭移动端菜单、回到页首
 * - 更新 document.title，方便分享与浏览器历史识别
 */
import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { profile } from '@/data/mock';
import { useSceneStore, useUIStore } from '@/store';
import { pageIdFromPath } from '@/utils/navigation';

export function useRouteSync(): void {
  const { pathname } = useLocation();

  // 用 layout effect 在浏览器绘制前完成滚动复位，避免切页时闪一下旧滚动位置
  useLayoutEffect(() => {
    const page = pageIdFromPath(pathname);
    const scene = useSceneStore.getState();

    scene.setActiveSection(page ?? 'home');
    scene.clearSelection();
    scene.hoverNode(null);
    scene.setScrollProgress(0);
    useUIStore.getState().closeMobileNav();

    const item = page
      ? NAV_ITEMS.find((navItem) => navItem.id === page)
      : undefined;
    const displayName = profile.name.replace(/[{}]/g, '');
    document.title = item
      ? `${item.label} · ${displayName} | Embodied Intelligence`
      : `页面未找到 · ${displayName}`;

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
}
