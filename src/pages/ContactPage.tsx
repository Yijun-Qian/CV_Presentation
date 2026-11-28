import type { ReactNode } from 'react';
import { profile } from '@/data/mock';
import { ContactIcon } from '@/components/ui/ContactIcon';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';

const isAvailableLink = (href: string): boolean =>
  Boolean(href) && !href.includes('{{');

export function ContactPage(): ReactNode {
  const email = profile.contacts.find((contact) => contact.id === 'mail');
  const emailHref = email?.href ?? '';
  const github = profile.contacts.find((contact) => contact.id === 'github');
  const githubHref = github?.href ?? '';

  return (
    <PageFrame
      id="contact"
      index="06"
      eyebrow="CONTACT / SIGNAL"
      title="联系方式"
      description="可以通过 Email 或 GitHub 找到我；Google Scholar 与 CV 会在后续补充。"
    >
      <div className="contact-grid">
        {profile.contacts.map((contact, index) => {
          const available = isAvailableLink(contact.href);
          const content = (
            <>
              <span className="contact-card__icon">
                <ContactIcon name={contact.icon} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">{contact.label}</span>
                <span
                  className={
                    available
                      ? 'contact-card__value'
                      : 'contact-card__value contact-card__value--pending'
                  }
                >
                  {contact.value}
                </span>
              </span>
              {available ? (
                <span className="contact-card__arrow" aria-hidden="true">
                  ↗
                </span>
              ) : (
                <span className="contact-card__pending">待补充</span>
              )}
            </>
          );

          return (
            <Reveal key={contact.id} delay={index * 0.05}>
              {available ? (
                <a
                  className="contact-card surface"
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    contact.href.startsWith('http')
                      ? 'noreferrer noopener'
                      : undefined
                  }
                  title={contact.label}
                >
                  {content}
                </a>
              ) : (
                <div
                  className="contact-card contact-card--pending surface"
                  aria-disabled="true"
                  title="联系方式待补充"
                >
                  {content}
                </div>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal className="availability surface" delay={0.08}>
        <div>
          <p className="panel-kicker">AVAILABILITY / 交流意愿</p>
          <h3 className="availability__title">目前开放以下交流形式</h3>
          <p className="availability__desc">
            作为本科生，目前以学习交流和课程项目为主。如果你也在学习具身智能，欢迎一起讨论。
          </p>
        </div>
        <div className="tag-row availability__tags">
          {profile.availability.map((item) => (
            <Tag key={item} tone="accent">
              {item}
            </Tag>
          ))}
        </div>
      </Reveal>

      <Reveal className="contact-cta surface" delay={0.12}>
        <div>
          <p className="panel-kicker">OPEN FOR EXCHANGE</p>
          <h3 className="contact-cta__title">
            欢迎交流具身智能的学习路径、课程资源与入门实践。
          </h3>
        </div>
        <div className="contact-cta__actions">
          {isAvailableLink(emailHref) ? (
            <GlowButton
              href={emailHref}
              icon={<span aria-hidden="true">↗</span>}
            >
              发送邮件
            </GlowButton>
          ) : null}
          {isAvailableLink(githubHref) ? (
            <GlowButton
              variant="ghost"
              href={githubHref}
              icon={<span aria-hidden="true">↗</span>}
            >
              访问 GitHub
            </GlowButton>
          ) : null}
        </div>
      </Reveal>

      <p className="contact-note">
        Google Scholar 与 CV 暂未提供，显示为「敬请期待」，后续会逐步补充。
      </p>
    </PageFrame>
  );
}
