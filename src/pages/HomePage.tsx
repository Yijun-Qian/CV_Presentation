import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { profile, SCENE_NODES } from '@/data/mock';
import { useSceneStore } from '@/store';
import { cx } from '@/utils/format';
import { pagePath } from '@/utils/navigation';
import { PlaceholderText } from '@/utils/placeholders';
import { NODE_KIND_COLOR } from '@/utils/scene';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageNav } from '@/components/ui/PageNav';
import { Reveal } from '@/components/ui/Reveal';
import { StatusDot } from '@/components/ui/Tag';

/** 首页：定位 + 3D 节点入口 + 页面导览 */
export function HomePage(): ReactNode {
  const hoveredNodeId = useSceneStore((state) => state.hoveredNodeId);
  const selectedNodeId = useSceneStore((state) => state.selectedNodeId);

  return (
    <div className="page-view page-view--home" data-page="home">
      <div className="container hero">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__index">00</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            <span>EMBODIED INTELLIGENCE · RESEARCH PORTFOLIO</span>
          </p>

          <h1 className="hero__name">
            <PlaceholderText text={profile.name} />
          </h1>
          <p className="hero__latin">{profile.latinName}</p>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <GlowButton
              to={pagePath('research')}
              icon={<span aria-hidden="true">→</span>}
            >
              探索研究方向
            </GlowButton>
            <GlowButton variant="ghost" to={pagePath('about')}>
              关于我
            </GlowButton>
          </div>

          <dl className="hero__stats">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </dd>
              </div>
            ))}
          </dl>

          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>

        <Reveal className="hero__panel surface" delay={0.15}>
          <header className="panel-head">
            <div>
              <p className="panel-kicker">NEURAL NODE MAP</p>
              <p className="panel-title">可交互节点</p>
            </div>
            <span className="panel-status">
              <StatusDot />
              {String(SCENE_NODES.length).padStart(2, '0')} NODES
            </span>
          </header>

          <ul className="node-list">
            {SCENE_NODES.map((node) => {
              const active =
                node.id === hoveredNodeId || node.id === selectedNodeId;
              return (
                <li key={node.id}>
                  <button
                    type="button"
                    className={cx('node-list__item', active && 'is-active')}
                    onMouseEnter={() => useSceneStore.getState().hoverNode(node.id)}
                    onMouseLeave={() => useSceneStore.getState().hoverNode(null)}
                    onFocus={() => useSceneStore.getState().hoverNode(node.id)}
                    onBlur={() => useSceneStore.getState().hoverNode(null)}
                    onClick={() => useSceneStore.getState().selectNode(node.id)}
                  >
                    <span
                      className="node-list__dot"
                      style={{ background: NODE_KIND_COLOR[node.kind] }}
                      aria-hidden="true"
                    />
                    <span className="node-list__text">
                      <span className="node-list__code">{node.code}</span>
                      <span className="node-list__label">{node.label}</span>
                    </span>
                    <span className="node-list__arrow" aria-hidden="true">
                      ↘
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <footer className="panel-foot">
            <span>悬停预亮 · 点击查看节点详情</span>
            <span className="panel-foot__count">3D / LIVE</span>
          </footer>
        </Reveal>
      </div>

      <div className="container home-explore">
        <div className="home-explore__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__index">NAV</span>
              <span className="eyebrow__rule" aria-hidden="true" />
              <span>EXPLORE / 浏览页面</span>
            </p>
            <h2 className="home-explore__title">按主题进入独立页面</h2>
          </div>
          <p className="home-explore__desc">
            内容已按主题拆分为独立页面，导航栏与右侧页面指示器均可直接跳转。
          </p>
        </div>

        <div className="explore-grid">
          {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => (
            <Link
              key={item.id}
              to={pagePath(item.id)}
              className="explore-card surface"
            >
              <span className="explore-card__head">
                <span className="explore-card__index">{item.index}</span>
                <span className="explore-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="explore-card__title">{item.label}</span>
              <span className="explore-card__en">{item.en}</span>
              <p className="explore-card__desc">{item.summary}</p>
            </Link>
          ))}
        </div>

        <PageNav current="home" />
      </div>
    </div>
  );
}
