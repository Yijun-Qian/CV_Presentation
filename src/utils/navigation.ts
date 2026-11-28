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
