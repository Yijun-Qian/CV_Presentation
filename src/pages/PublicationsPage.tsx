import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { publications } from '@/data/mock';
import { useUIStore } from '@/store';
import type { PublicationStatus } from '@/types';
import { cx, pad } from '@/utils/format';
import { pagePath } from '@/utils/navigation';
import { PlaceholderText } from '@/utils/placeholders';
import { EmptyState } from '@/components/ui/EmptyState';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';

const STATUS_LABEL: Record<PublicationStatus, string> = {
  published: 'PUBLISHED',
  preprint: 'PREPRINT',
  'under-review': 'UNDER REVIEW',
};

const ALL_TAGS = Array.from(
  new Set(publications.flatMap((publication) => publication.tags)),
);

const isPlaceholderLink = (href: string): boolean => href.includes('{{');

export function PublicationsPage(): ReactNode {
  const activeTag = useUIStore((state) => state.publicationTag);
  const setPublicationTag = useUIStore((state) => state.setPublicationTag);

  const filtered = publications.filter(
    (publication) =>
      activeTag === 'all' || publication.tags.includes(activeTag),
  );

  return (
    <PageFrame
      id="publications"
      index="04"
      eyebrow="PUBLICATIONS / OUTPUT"
      title="论文成果"
      description="目前还没有正式发表的论文或预印本。等有成果后，会在这里更新。"
    >
      {publications.length === 0 ? (
        <EmptyState
          eyebrow="PUBLICATIONS / PENDING"
          description="我目前是大二本科生，还没有论文发表。后续如果完成论文、预印本或可公开的写作，会在这里补充。"
          meta={['当前阶段：本科二年级', '关注方向：具身智能', '成果状态：筹备中']}
          action={
            <GlowButton variant="ghost" to={pagePath('research')}>
              先看看我的研究兴趣
            </GlowButton>
          }
        />
      ) : (
        <>
          <Reveal className="pub-toolbar">
            <div
              className="pub-filters"
              role="tablist"
              aria-label="按研究标签筛选论文"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTag === 'all'}
                className={cx('filter-chip', activeTag === 'all' && 'is-active')}
                onClick={() => setPublicationTag('all')}
              >
                全部
                <span>{pad(publications.length)}</span>
              </button>
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={activeTag === tag}
                  className={cx('filter-chip', activeTag === tag && 'is-active')}
                  onClick={() => setPublicationTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <p className="pub-count">
              <span>{pad(filtered.length)}</span> / {pad(publications.length)}{' '}
              RECORDS
            </p>
          </Reveal>

          <div className="pub-list">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((publication, index) => (
                <motion.article
                  key={publication.id}
                  layout
                  className="pub-item surface"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                >
                  <div className="pub-item__year">
                    <span>{publication.year}</span>
                    <span className="pub-item__index">{pad(index + 1)}</span>
                  </div>

                  <div className="pub-item__body">
                    <div className="pub-item__meta">
                      <span className="pub-item__venue">
                        {publication.venueShort}
                      </span>
                      <span className="pub-item__venue-full">
                        {publication.venue}
                      </span>
                      <span
                        className={cx(
                          'pub-item__status',
                          `pub-item__status--${publication.status}`,
                        )}
                      >
                        {STATUS_LABEL[publication.status]}
                      </span>
                    </div>

                    <h3 className="pub-item__title">{publication.title}</h3>

                    <p className="pub-item__authors">
                      {publication.authors.map((author, authorIndex) => (
                        <Fragment
                          key={`${publication.id}-author-${authorIndex}`}
                        >
                          {authorIndex > 0 ? ', ' : ''}
                          <PlaceholderText text={author} />
                        </Fragment>
                      ))}
                    </p>

                    {publication.highlight ? (
                      <p className="pub-item__highlight">
                        {publication.highlight}
                      </p>
                    ) : null}

                    <div className="tag-row">
                      {publication.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </div>

                  <div className="pub-item__links">
                    {publication.links.map((link) => (
                      <a
                        key={link.label}
                        className="text-link"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        title={
                          isPlaceholderLink(link.href)
                            ? '占位链接，请在数据中替换'
                            : link.label
                        }
                        onClick={(event) => {
                          if (isPlaceholderLink(link.href))
                            event.preventDefault();
                        }}
                      >
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </PageFrame>
  );
}
