import type { ReactNode } from 'react';
import { projects } from '@/data/mock';
import type { ProjectStatus } from '@/types';
import { cx } from '@/utils/format';
import { PageFrame } from '@/components/ui/PageFrame';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';

const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: 'ACTIVE',
  prototype: 'PROTOTYPE',
  archived: 'ARCHIVED',
};

export function ProjectsPage(): ReactNode {
  return (
    <PageFrame
      id="projects"
      index="05"
      eyebrow="PROJECTS / ENGINEERING"
      title="工程实践"
      description="把研究想法落到可运行系统上的工程记录（mock）。包含实验平台、自研硬件与评测工具。"
    >
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.07}>
            <article className="project-card surface">
              <header className="project-card__head">
                <span className="project-card__code">{project.code}</span>
                <span
                  className={cx(
                    'project-card__status',
                    `project-card__status--${project.status}`,
                  )}
                >
                  {STATUS_LABEL[project.status]}
                </span>
              </header>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__meta">
                <span>{project.role}</span>
                <span className="project-card__dot" aria-hidden="true" />
                <span>{project.period}</span>
              </p>
              <p className="project-card__desc">{project.description}</p>

              <dl className="project-card__metrics">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="tag-row">
                {project.stack.map((tech) => (
                  <Tag key={tech} tone="muted">
                    {tech}
                  </Tag>
                ))}
              </div>

              <footer className="project-card__foot">
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  title="占位链接，请在 mock 数据中替换"
                  onClick={(event) => {
                    if (project.link.includes('{{')) event.preventDefault();
                  }}
                >
                  项目主页
                  <span aria-hidden="true">↗</span>
                </a>
                <span className="project-card__serial">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
              </footer>
            </article>
          </Reveal>
        ))}
      </div>
    </PageFrame>
  );
}
