import type { ReactNode } from 'react';
import type { SectionId } from '@/types';
import { PageNav } from './PageNav';
import { SectionHeader } from './SectionHeader';

interface PageFrameProps {
  id: SectionId;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

/** 内容页统一外壳：固定导航留白 + 页头 + 页脚翻页 */
export function PageFrame({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
}: PageFrameProps): ReactNode {
  return (
    <div className="page-view" data-page={id}>
      <div className="container">
        <SectionHeader
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
        <PageNav current={id} />
      </div>
    </div>
  );
}
