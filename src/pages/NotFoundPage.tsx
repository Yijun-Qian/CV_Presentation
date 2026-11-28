import type { ReactNode } from 'react';
import { GlowButton } from '@/components/ui/GlowButton';
import { pagePath } from '@/utils/navigation';

export function NotFoundPage(): ReactNode {
  return (
    <div className="page-view not-found" data-page="not-found">
      <div className="container not-found__inner">
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          <span>SIGNAL LOST / 页面未找到</span>
        </p>
        <h1 className="not-found__title">这个坐标没有内容</h1>
        <p className="not-found__desc">
          你访问的页面不存在，或者链接已经失效。可以返回首页，或直接进入研究方向页面。
        </p>
        <div className="not-found__actions">
          <GlowButton to={pagePath('home')} icon={<span aria-hidden="true">→</span>}>
            返回首页
          </GlowButton>
          <GlowButton variant="ghost" to={pagePath('research')}>
            浏览研究方向
          </GlowButton>
        </div>
      </div>
    </div>
  );
}
