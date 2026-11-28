import type { ReactNode } from 'react';
import { profile } from '@/data/mock';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { PlaceholderText } from '@/utils/placeholders';

export function AboutPage(): ReactNode {
  return (
    <PageFrame
      id="about"
      index="02"
      eyebrow="ABOUT / PROFILE"
      title="研究简介"
      description="研究兴趣、方法与合作背景。正文与身份字段均为 mock / 占位内容，可在 src/data/mock/profile.ts 中替换。"
    >
      <div className="about-grid">
        <Reveal className="about__bio surface">
          <p className="panel-kicker">ABSTRACT / 摘要</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="about__paragraph">
              <PlaceholderText text={paragraph} />
            </p>
          ))}

          <div className="about__keywords">
            <p className="panel-kicker">KEYWORDS / 研究关键词</p>
            <div className="tag-row">
              {profile.keywords.map((keyword) => (
                <Tag key={keyword} tone="accent">
                  {keyword}
                </Tag>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="about__facts surface" delay={0.08}>
          <p className="panel-kicker">IDENTITY / 身份信息</p>
          <dl className="fact-list">
            <div>
              <dt>AFFILIATION</dt>
              <dd>
                <PlaceholderText text={profile.affiliation} />
              </dd>
            </div>
            <div>
              <dt>LABORATORY</dt>
              <dd>
                <PlaceholderText text={profile.lab} />
              </dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>
                <PlaceholderText text={profile.location} />
              </dd>
            </div>
            <div>
              <dt>POSITION</dt>
              <dd>{profile.role}</dd>
            </div>
          </dl>

          <div className="about__focus">
            <div className="about__focus-head">
              <span className="panel-kicker">CURRENT FOCUS</span>
              <span className="about__focus-pulse" aria-hidden="true" />
            </div>
            <p>
              面向非结构化环境的具身操作：多模态表征、长程任务分解与安全的人机协同。
            </p>
            <div className="focus-meter">
              <span style={{ width: '72%' }} />
            </div>
            <p className="focus-meter__label">
              <span>RESEARCH READINESS</span>
              <span>72%</span>
            </p>
          </div>
        </Reveal>
      </div>

      <section className="principles-section">
        <div className="block-head">
          <div>
            <p className="panel-kicker">PRINCIPLES / 研究原则</p>
            <h3 className="block-title">我如何做研究</h3>
          </div>
          <p className="block-desc">
            三条长期坚持的研究原则，决定了问题选择、实验设计与系统落地方式。
          </p>
        </div>

        <div className="principle-grid">
          {profile.researchPrinciples.map((principle, index) => (
            <Reveal key={principle.id} delay={index * 0.06}>
              <article className="principle-card surface">
                <span className="principle-card__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="principle-card__title">{principle.title}</h4>
                <p className="principle-card__desc">{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
