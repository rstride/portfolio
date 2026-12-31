import { profile } from '@/lib/profile';
import { ArticleBody } from '@/components/article-body';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { StructuredData } from '@/components/structured-data';
import { markdownToHtml, sectionHeadings } from '@/lib/markdown';
import { getProjectCaseStudyBySlug } from '@/lib/projects';
import { breadcrumbJsonLd, localizedPath, type Locale } from '@/lib/seo';
import { KfsDemo } from './kfs-demo';
import { projectsContent } from './projects-content';

export async function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProjectCaseStudyBySlug(locale, slug);
  if (!project) notFound();
  const t = projectsContent[locale];
  const html = await markdownToHtml(project.content, locale);
  const contents = (
    <ol>{sectionHeadings(html).map(heading => (
      <li key={heading.id}><a href={`#${heading.id}`}>{heading.title}</a></li>
    ))}</ol>
  );
  const interactive = slug === 'kfs';
  return <div className="page-frame project-page">
    <StructuredData data={breadcrumbJsonLd(locale, [
      { name: locale === 'fr' ? 'Accueil' : 'Home', path: '/' },
      { name: locale === 'fr' ? 'Projets' : 'Projects', path: '/projects' },
      { name: project.title, path: `/projects/${project.slug}` },
    ])} />
    <Link href={localizedPath(locale, '/projects')} className="portfolio-evidence project-back"><ArrowLeft className="size-4" aria-hidden="true" />{t.back}</Link>
    <article>
      <div className={interactive ? 'project-overview has-demo' : 'project-overview'}>
        <header className="portfolio-page-header project-header">
          <span className="home-kicker">{project.category ?? t.kicker}</span>
          <h1>{project.title}</h1>
          <p>{project.intro ?? project.summary}</p>
          <div className="project-details">
            <dl className="project-facts">
              <div><dt>{t.role}</dt><dd>{project.role}</dd></div>
              {project.period && <div><dt>{project.periodLabel ?? t.period}</dt><dd>{project.period}</dd></div>}
            </dl>
            <ul className="project-tags" aria-label={t.technologies}>
              {project.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
            {project.externalUrl && (
              <a className="portfolio-evidence" href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                {project.externalLabel ?? t.product}<ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </header>
        {interactive ? <KfsDemo locale={locale} preview={project.coverImage} /> : (
          <figure>
            <div className="project-cover">
              <Image
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                sizes="(max-width: 959px) 96vw, (max-width: 1363px) 43vw, 568px"
                loading="eager"
                className={project.coverFit === 'contain' ? 'object-contain' : 'object-cover'}
              />
            </div>
            {slug === 'journees-cybersecurite-42-perpignan' && <figcaption>{project.coverAlt}</figcaption>}
          </figure>
        )}
      </div>
      <div className="project-reading-grid">
        <nav className="project-contents" aria-label={t.contents}>
          <div><span className="home-kicker">{t.contents}</span>{contents}</div>
          <details>
            <summary>{t.contents}<ChevronDown size={18} aria-hidden /></summary>
            {contents}
          </details>
        </nav>
        <ArticleBody className="project-prose" html={html} />
      </div>
    </article>
    <section className="project-closing"><div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><Link href={localizedPath(locale, '/contact?topic=recruitment&source=project')} className="cta-primary inline-flex">{profile[locale].hiring}<ArrowUpRight className="size-4" aria-hidden="true" /></Link></section>
  </div>;
}
