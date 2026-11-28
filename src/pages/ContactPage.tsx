import type { ReactNode } from 'react';
import { profile } from '@/data/mock';
import { ContactIcon } from '@/components/ui/ContactIcon';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { pagePath } from '@/utils/navigation';
import { PlaceholderText } from '@/utils/placeholders';

const isPlaceholderLink = (href: string): boolean => href.includes('{{');

export function ContactPage(): ReactNode {
  const mail = profile.contacts.find((contact) => contact.id === 'mail');
  const mailHref = mail?.href ?? '';
  const mailIsPlaceholder = isPlaceholderLink(mailHref);

  return (
    <PageFrame
      id="contact"
      index="06"
      eyebrow="CONTACT / SIGNAL"
      title="建立连接"
      description="欢迎围绕具身智能、机器人学习与多模态感知展开交流。以下联系方式均为占位符。"
    >
      <div className="contact-grid">
        {profile.contacts.map((contact, index) => (
          <Reveal key={contact.id} delay={index * 0.05}>
            <a
              className="contact-card surface"
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              title={
                isPlaceholderLink(contact.href)
                  ? '占位链接，请在 src/data/mock/profile.ts 中替换'
                  : contact.label
              }
              onClick={(event) => {
                if (isPlaceholderLink(contact.href)) event.preventDefault();
              }}
            >
              <span className="contact-card__icon">
                <ContactIcon name={contact.icon} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">{contact.label}</span>
                <span className="contact-card__value">
                  <PlaceholderText text={contact.value} />
                </span>
              </span>
              <span className="contact-card__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="availability surface" delay={0.08}>
        <div>
          <p className="panel-kicker">AVAILABILITY / 开放合作</p>
          <h3 className="availability__title">当前开放以下合作形式</h3>
          <p className="availability__desc">
            如果你在做具身智能、机器人操作或人机协同相关的研究与工程，欢迎直接联系。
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
          <p className="panel-kicker">OPEN FOR COLLABORATION</p>
          <h3 className="contact-cta__title">
            欢迎交流具身智能、机器人学习与多模态感知相关的研究与合作机会。
          </h3>
        </div>
        <div className="contact-cta__actions">
          <GlowButton
            href={mailIsPlaceholder ? undefined : mailHref}
            disabled={mailIsPlaceholder}
            icon={<span aria-hidden="true">↗</span>}
          >
            {mailIsPlaceholder ? '替换邮箱后启用' : '发送邮件'}
          </GlowButton>
          <GlowButton variant="ghost" to={pagePath('research')}>
            查看研究方向
          </GlowButton>
        </div>
      </Reveal>

      <p className="contact-note">
        // 占位说明：所有 <code>{'{{TOKEN}}'}</code>{' '}
        会被渲染为带虚线框的占位标记，替换入口见 README
      </p>
    </PageFrame>
  );
}
