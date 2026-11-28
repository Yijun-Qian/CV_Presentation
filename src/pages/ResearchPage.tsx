import type { ReactNode } from 'react';
import { researchDirections, researchPipeline } from '@/data/mock';
import { useSceneStore } from '@/store';
import { PageFrame } from '@/components/ui/PageFrame';
import { ResearchIcon } from '@/components/ui/ResearchIcon';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';

/** 研究方向 → 3D 节点的映射：卡片悬停 / 点击时联动场景 */
const RESEARCH_NODE_LINK: Record<string, string> = {
  perception: 'vision',
  vla: 'policy',
  sim2real: 'sim',
  hri: 'memory',
};

export function ResearchPage(): ReactNode {
  return (
    <PageFrame
      id="research"
      index="03"
      eyebrow="RESEARCH / DIRECTIONS"
      title="研究方向"
      description="四个长期关注的研究方向，以及从问题定义到实机部署的完整闭环。悬停卡片会预亮对应的 3D 节点，点击卡片可打开节点详情。"
    >
      <div className="research-grid">
        {researchDirections.map((direction, index) => {
          const nodeId = RESEARCH_NODE_LINK[direction.id];

          return (
            <Reveal key={direction.id} delay={index * 0.06}>
              <article
                className="research-card surface"
                onMouseEnter={() => {
                  if (nodeId) useSceneStore.getState().hoverNode(nodeId);
                }}
                onMouseLeave={() => useSceneStore.getState().hoverNode(null)}
                onClick={() => {
                  if (nodeId) useSceneStore.getState().selectNode(nodeId);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && nodeId) {
                    useSceneStore.getState().selectNode(nodeId);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${direction.title}，点击查看 3D 节点`}
              >
                <header className="research-card__head">
                  <span className="research-card__code">{direction.code}</span>
                  <span className="research-card__icon">
                    <ResearchIcon name={direction.icon} />
                  </span>
                </header>

                <h3 className="research-card__title">{direction.title}</h3>
                <p className="research-card__subtitle">{direction.subtitle}</p>
                <p className="research-card__desc">{direction.description}</p>

                <div className="tag-row">
                  {direction.keywords.map((keyword) => (
                    <Tag key={keyword}>{keyword}</Tag>
                  ))}
                </div>

                <dl className="research-card__metrics">
                  {direction.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <footer className="research-card__foot">
                  <span className="research-card__hint">
                    联动节点 · {nodeId?.toUpperCase()}
                  </span>
                  <span aria-hidden="true">→</span>
                </footer>
              </article>
            </Reveal>
          );
        })}
      </div>

      <section className="pipeline-section">
        <div className="block-head">
          <div>
            <p className="panel-kicker">RESEARCH LOOP / 研究闭环</p>
            <h3 className="block-title">从问题到实机</h3>
          </div>
          <p className="block-desc">
            每个方向都遵循相同的实验闭环：先定义可验证的问题，再用数据与仿真放大规模，最后回到真实机器人。
          </p>
        </div>

        <ol className="pipeline">
          {researchPipeline.map((step) => (
            <li key={step.id} className="pipeline-step surface">
              <span className="pipeline-step__step">{step.step}</span>
              <h4 className="pipeline-step__title">{step.title}</h4>
              <p className="pipeline-step__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </PageFrame>
  );
}
