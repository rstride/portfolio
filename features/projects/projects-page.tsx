import { LayoutGrid, List } from 'lucide-react';

import { getProjectCaseStudies } from '@/lib/projects';
import type { Locale } from '@/lib/seo';
import { ProjectCard } from './project-card';
import { projectsContent } from './projects-content';

export function ProjectsPage({ locale }: { locale: Locale }) {
  const t = projectsContent[locale];
  const projects = getProjectCaseStudies(locale);

  return (
    <div className="page-frame projects-page">
      <header className="portfolio-page-header projects-heading">
        <h1>{t.title}<span aria-hidden="true" className="text-primary">.</span></h1>
        <p>{t.intro}</p>
        {projects.length > 0 && (
          <fieldset className="project-layout">
            <legend className="sr-only">{t.layout}</legend>
            <label>
              <input className="sr-only" type="radio" name="layout" value="gallery" defaultChecked />
              <span><LayoutGrid size={18} aria-hidden /><span className="sr-only sm:not-sr-only">{t.gallery}</span></span>
            </label>
            <label>
              <input className="sr-only" type="radio" name="layout" value="list" />
              <span><List size={19} aria-hidden /><span className="sr-only sm:not-sr-only">{t.list}</span></span>
            </label>
          </fieldset>
        )}
      </header>
      <div className="projects-list">
        {projects.length ? projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        )) : <p>{t.empty}</p>}
      </div>
    </div>
  );
}
