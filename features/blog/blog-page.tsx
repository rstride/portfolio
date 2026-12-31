import { Rss } from 'lucide-react';
import { BlogList } from '@/components/blog-list';
import { localizedPath, type Locale } from '@/lib/site-url';
import { archivePosts } from './archive-data';

export function BlogPage({ locale }: { locale: Locale }) {
  const fr = locale === 'fr';
  return (
    <div className="page-frame blog-page">
      <header className="portfolio-page-header archive-header">
        <h1>Blog<span className="text-primary" aria-hidden="true">.</span></h1>
        <p>{fr ? 'Sécurité applicative, write-ups et veille mensuelle.' : 'Application security, lab write-ups and monthly recaps.'}</p>
        <a className="cta-text archive-feed" href={localizedPath(locale, '/feed.xml')}>
          <Rss size={17} aria-hidden />{fr ? 'Flux RSS' : 'RSS feed'}
        </a>
      </header>
      <BlogList posts={archivePosts(locale)} locale={locale} />
    </div>
  );
}
