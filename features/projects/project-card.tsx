import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';

import type { ProjectCaseStudyMeta } from '@/lib/projects';
import { localizedPath, type Locale } from '@/lib/seo';
import { ProjectCover } from './project-cover';
import { projectsContent } from './projects-content';

export function ProjectCard({ project, locale }: { project: ProjectCaseStudyMeta; locale: Locale }) {
  const t = projectsContent[locale];
  const href = localizedPath(locale, '/projects/' + project.slug);
  // The KFS document has its own frame policy. A client-side navigation
  // would keep the previous document's policy when launching the emulator.
  const ProjectLink = project.slug === 'kfs' ? 'a' : Link;
  return (
    <article className="project-card">
      <div className="work-link">
        <ProjectCover project={project} />
        <div className="project-card-body">
          <h2>
            <ProjectLink href={href}>{project.title}<ArrowRight size={22} aria-hidden /></ProjectLink>
          </h2>
          <p>{project.summary}</p>
        </div>
      </div>
      <div className="project-card-footer">
        <ul className="project-tags" aria-label={t.technologies}>
          {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {project.slug === 'kfs' ? (
          <a className="portfolio-evidence" href={href + '#demo'}>
            <Play size={14} fill="currentColor" aria-hidden />{t.demo}
          </a>
        ) : project.externalUrl && (
          <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="portfolio-evidence">
            {project.externalLabel ?? t.product}<ArrowUpRight size={16} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
