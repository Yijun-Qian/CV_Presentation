import type { NavigateFunction } from 'react-router-dom';
import type { SectionId } from '@/types';

/** 路由路径：与 NAV_ITEMS 中每个页面一一对应 */
export const PAGE_PATHS: Record<SectionId, string> = {
  home: '/',
  about: '/about',
  research: '/research',
  publications: '/publications',
  projects: '/projects',
  contact: '/contact',
};

export function pagePath(id: SectionId): string {
  return PAGE_PATHS[id];
}

/** 浏览器实际地址（含部署 base），用于 3D HTML 标签等 Router 上下文之外的链接 */
export function browserPath(id: SectionId): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${pagePath(id)}`;
}

let routerNavigate: NavigateFunction | null = null;

/** 由 App 在 BrowserRouter 内部绑定，供 3D 场景中的导航标签调用 */
export function bindRouterNavigate(navigate: NavigateFunction | null): void {
  routerNavigate = navigate;
}

/** 站内导航：优先走 React Router；未绑定时退化为整页跳转 */
export function navigateToPage(id: SectionId): void {
  if (routerNavigate) {
    routerNavigate(pagePath(id));
    return;
  }
  window.location.assign(browserPath(id));
}

/** 由当前 pathname 反查页面 ID；未匹配返回 null（交给 404 页面处理） */
export function pageIdFromPath(pathname: string): SectionId | null {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const entry = (Object.keys(PAGE_PATHS) as SectionId[]).find(
    (id) => PAGE_PATHS[id] === normalized,
  );
  return entry ?? null;
}
