import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { typeName } from '@/lib/article-types';
import { localizedPath, type Locale } from '@/lib/site-url';
import type { ArchivePost } from './archive';
import { ArticleCover } from './article-cover';

interface CardProps {
  post: ArchivePost;
  locale: Locale;
  date: Intl.DateTimeFormat;
  featured?: boolean;
  onPage?: boolean;
}

export function ArticleCard({ post, locale, date, featured, onPage }: CardProps) {
  const detail = post.difficulty ?? post.severity;
  return (
    <article className={featured ? 'archive-feature work-link' : 'archive-card'} data-on-page={onPage}>
      {featured && <ArticleCover post={post} />}
      <div className="archive-meta">
        <span>{typeName(post.category, locale)}</span>
        <time dateTime={post.date}>{date.format(new Date(post.date))}</time>
      </div>
      <div className="archive-copy">
        <h3><Link href={localizedPath(locale, '/blog/' + post.slug)}>{post.title}</Link></h3>
        {!featured && <p>{post.excerpt}</p>}
      </div>
      {!featured && detail && <span className="archive-level">{detail}</span>}
      <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden />
    </article>
  );
}
