import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '@/config/sections';
import { SCENE_NODES } from '@/data/mock';
import { useSceneStore } from '@/store';
import { cx } from '@/utils/format';
import { pagePath } from '@/utils/navigation';
import { NODE_KIND_COLOR } from '@/utils/scene';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageNav } from '@/components/ui/PageNav';
import { Reveal } from '@/components/ui/Reveal';
import { StatusDot } from '@/components/ui/Tag';

/** 首页：主题欢迎页 + 3D 概念节点入口 + 页面导览，不展示个人资料 */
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

          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>

        <Reveal className="hero__panel surface" delay={0.15}>
          <header className="panel-head">
            <div>
              <p className="panel-kicker">NEURAL NODE MAP</p>
              <p className="panel-title">3D 概念节点</p>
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
            <span>3D 概念图 · 点击查看节点说明</span>
            <span className="panel-foot__count">CONCEPT / 3D</span>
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
