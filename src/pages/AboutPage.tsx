import type { ReactNode } from 'react';
import { profile } from '@/data/mock';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';

export function AboutPage(): ReactNode {
  return (
    <PageFrame
      id="about"
      index="02"
      eyebrow="ABOUT / PROFILE"
      title="关于我"
      description="华中科技大学大二本科生，生物科学（中外）背景，对具身智能保持长期好奇。以下是我的个人背景、联系方式与学习原则。"
    >
      <div className="about-grid">
        <Reveal className="about__portrait-card surface">
          <figure className="about__photo">
            <img
              src={profile.avatarUrl}
              alt={`${profile.name}的照片`}
              loading="lazy"
            />
            <figcaption>
              <span>{profile.latinName}</span>
              <span>UNDERGRADUATE · 2026</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="about__bio surface" delay={0.04}>
          <p className="panel-kicker">ABSTRACT / 摘要</p>
          <p className="about__lead">{profile.tagline}</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="about__paragraph">
              {paragraph}
            </p>
          ))}

          <div className="about__keywords">
            <p className="panel-kicker">KEYWORDS / 关键词</p>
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
              <dt>STAGE / 阶段</dt>
              <dd>{profile.stage}</dd>
            </div>
            <div>
              <dt>MAJOR / 专业</dt>
              <dd>{profile.major}</dd>
            </div>
            <div>
              <dt>RESEARCH INTEREST / 兴趣</dt>
              <dd>具身智能</dd>
            </div>
            <div>
              <dt>AFFILIATION / 学校</dt>
              <dd>{profile.affiliation}</dd>
            </div>
            <div>
              <dt>LAB / 实验室</dt>
              <dd>{profile.lab}</dd>
            </div>
            <div>
              <dt>EMAIL / 邮箱</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>LOCATION / 所在地</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>

          <div className="about__focus">
            <div className="about__focus-head">
              <span className="panel-kicker">CURRENT FOCUS / 当前关注</span>
              <span className="about__focus-pulse" aria-hidden="true" />
            </div>
            <p>
              补充数学、编程与机器人基础，阅读具身智能相关文献，并尝试在仿真环境中完成入门实验。
            </p>
            <div className="tag-row">
              <Tag>基础课程</Tag>
              <Tag>文献阅读</Tag>
              <Tag>仿真练习</Tag>
            </div>
          </div>
        </Reveal>
      </div>

      <section className="principles-section">
        <div className="block-head">
          <div>
            <p className="panel-kicker">LEARNING PRINCIPLES / 学习原则</p>
            <h3 className="block-title">我如何学习</h3>
          </div>
          <p className="block-desc">
            现阶段的三条学习原则。先把过程走扎实，再谈更远的目标。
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
