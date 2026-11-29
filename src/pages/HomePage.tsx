import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { pagePath } from '@/utils/navigation';
import { GlowButton } from '@/components/ui/GlowButton';

/** 首页：无顶部导航栏的沉浸式主题页；桌面端入口由 3D 线框球顶点承担，移动端使用六格链接 */
export function HomePage(): ReactNode {
  return (
    <div className="page-view page-view--home" data-page="home">
      <div className="container hero">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__index">00</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            <span>EMBODIED INTELLIGENCE · LEARNING PORTFOLIO</span>
          </p>

          <h1 className="hero__title">具身智能</h1>
          <p className="hero__title-en">EMBODIED INTELLIGENCE</p>

          <p className="hero__lead">
            一个关于具身智能的学习档案：从感知、决策到行动，记录基础、文献、实验与仍然存在的问题。
          </p>

          <div className="hero__actions">
            <GlowButton
              to={pagePath('research')}
              icon={<span aria-hidden="true">→</span>}
            >
              探索学习兴趣
            </GlowButton>
            <GlowButton variant="ghost" to={pagePath('about')}>
              关于我
            </GlowButton>
          </div>

          <div className="hero__outline" aria-hidden="true">
            <span>
              <b>01</b>
              感知
              <em>PERCEPTION</em>
            </span>
            <span>
              <b>02</b>
              决策
              <em>DECISION</em>
            </span>
            <span>
              <b>03</b>
              行动
              <em>ACTION</em>
            </span>
          </div>

          {/* 平板 / 手机端的页面入口；桌面端由 3D 线框球周围的六个顶点标签承担 */}
          <nav className="hero__page-links" aria-label="页面导航">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={pagePath(item.id)}
                className="hero__page-link"
              >
                <span>{item.index}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
