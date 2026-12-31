import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Mail } from 'lucide-react';

import { StructuredData } from '@/components/structured-data';
import { profile } from '@/lib/profile';
import { typeName } from '@/lib/article-types';
import { getBlogPosts } from '@/lib/markdown';
import { getProjectCaseStudies } from '@/lib/projects';
import { localizedPath, personJsonLd, type Locale } from '@/lib/seo';
import { homeContent } from './home-content';
import { Portrait } from './portrait';
import { ProjectArt } from './project-art';

export function HomePage({ locale }: { locale: Locale }) {
  const t = homeContent[locale];
  const [first, last] = profile.name.split(' ');
  const path = (route: string) => localizedPath(locale, route);
  const projects = getProjectCaseStudies(locale).filter((project) => project.featured);
  const projectLabels: Partial<Record<string, string>> = t.projectLabels;
  const posts = getBlogPosts(locale);
  const selectedPosts = [
    ...posts.filter((post) => post.featured),
    ...posts.filter((post) => !post.featured),
  ].slice(0, 3);
  const date = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });

  return (
    <div className="portfolio-home">
      <StructuredData data={personJsonLd(locale)} />
      <section className="home-hero page-frame" aria-labelledby="home-title">
        <p className="work-status">{t.status}</p>
        <h1 id="home-title">
          <span className="name-mask"><span>{first}</span></span>{' '}
          <span className="name-mask"><span>{last}<span className="name-dot" aria-hidden="true">.</span></span></span>
        </h1>
        <p className="home-role">{profile[locale].role}</p>
        <p className="home-intro">
          <Link href={path('/projects/prismasec')}>PrismaSec</Link> {t.prismaSecIntro}{' '}
          <Link href={path('/projects/prismahunt')}>PrismaHunt</Link> {t.prismaHuntIntro}
        </p>
        <div className="home-actions">
          <a href="#projects" className="cta-primary">
            {t.viewProjects}<ArrowDown size={18} aria-hidden />
          </a>
          <Link href={path('/blog')} className="cta-secondary">
            <BookOpen size={17} aria-hidden />{t.readBlog}
          </Link>
        </div>
        <div className="home-socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.52-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.26 3.4.96.1-.75.41-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.11-.12-.3-.52-1.48.11-3.07 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.81 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.59.24 2.77.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
            </svg>
            GitHub<ArrowUpRight size={14} aria-hidden />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm3.2 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM4.6 9.3h3.2v10.3H4.6zm5.4 0h3.1v1.4c.5-.9 1.5-1.7 3.2-1.7 3.4 0 3.9 2.2 3.9 5v5.6H17v-5c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8v5.1H10Z" />
            </svg>
            LinkedIn<ArrowUpRight size={14} aria-hidden />
          </a>
          <a href={'mailto:' + profile.email}><Mail size={17} aria-hidden />{profile.email}</a>
        </div>
        <Portrait alt={t.portraitAlt} />
      </section>

      <section className="page-frame home-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <h2 id="projects-title">{t.projects}</h2>
          <Link href={path('/projects')} className="cta-text">{t.allProjects}<ArrowRight size={17} aria-hidden /></Link>
        </div>
        <div className="selected-work">
          {projects.map(({ slug, title, summary, tags }) => (
            <article key={slug}>
              <Link href={path('/projects/' + slug)} className="work-link">
                <div className={'work-cover work-cover--' + slug}>
                  <ProjectArt slug={slug} />
                  <h3>{slug === 'kfs' ? <>KFS{' '}<span>Kernel From Scratch</span></> : title}</h3>
                  <span className="work-topic">{projectLabels[slug] ?? tags[0]}</span>
                  <ArrowUpRight size={22} aria-hidden />
                </div>
                <p>{summary}</p>
                <ul className="project-tags">
                  {tags.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="page-frame home-section" id="articles" aria-labelledby="articles-title">
        <div className="section-heading">
          <h2 id="articles-title">Blog</h2>
          <Link href={path('/blog')} className="cta-text">{t.allArticles}<ArrowRight size={17} aria-hidden /></Link>
        </div>
        <div className="writing-list">
          {selectedPosts.map((post) => (
            <article key={post.slug}>
              <Link href={path('/blog/' + post.slug)}>
                <span>{typeName(post.category, locale)}</span>
                <h3>{post.title}</h3>
                <time dateTime={post.date}>{date.format(new Date(post.date))}</time>
                <ArrowUpRight size={20} aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
