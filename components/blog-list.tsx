'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import type { BlogPostMeta } from '@/lib/markdown';
import { articleTypes, typeName } from '@/lib/article-types';

function subscribe(refresh: () => void) {
  window.addEventListener('popstate', refresh);
  window.addEventListener('archive-change', refresh);
  return () => {
    window.removeEventListener('popstate', refresh);
    window.removeEventListener('archive-change', refresh);
  };
}

function update(filters: Record<string, string>) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
  window.dispatchEvent(new Event('archive-change'));
}

export function matchesPost(post: BlogPostMeta, category: string, tag: string, query: string) {
  return (!category || post.category === category)
    && (!tag || post.tags.includes(tag))
    && [post.id, post.title, post.content, post.excerpt, ...post.tags]
      .some(value => value?.toLowerCase().includes(query.toLowerCase().trim()));
}

export function BlogList({ posts, locale }: { posts: BlogPostMeta[]; locale: 'fr' | 'en' }) {
  const fr = locale === 'fr';
  const params = new URLSearchParams(useSyncExternalStore(subscribe, () => location.search, () => ''));
  const query = params.get('q') ?? '';
  const tags = [...new Set(posts.flatMap(post => post.tags))].filter(tag => !articleTypes.includes(tag)).sort();
  const tag = tags.find(t => t === params.get('tag')) ?? '';
  const category = articleTypes.find(t => t === params.get('category')) ?? '';
  const filtered = posts.filter(post => matchesPost(post, category, tag, query));
  const reset = () => update({ category: '', tag: '', q: '' });

  return <div className="archive">
    <div className="archive-tools">
      <label className="sr-only" htmlFor={`blog-search-${locale}`}>{fr ? 'Rechercher un article' : 'Search articles'}</label>
      <input id={`blog-search-${locale}`} type="search" value={query} onChange={e => update({ q: e.target.value })}
        placeholder={fr ? 'Rechercher un article…' : 'Search articles…'} />
      <div className="flex flex-wrap gap-2" role="group" aria-label={fr ? 'Type d’article' : 'Article type'}>
        {['', ...articleTypes].map(type => <button key={type} type="button" aria-pressed={category === type}
          onClick={() => update({ category: type })}>{typeName(type, locale, true)}</button>)}
      </div>
      <details>
        <summary>{fr ? 'Filtrer par sujet' : 'Filter by topic'} {tag && ` · ${tag}`}</summary>
        <div className="flex flex-wrap gap-2 py-3">
          {tags.map(t => <button type="button" key={t} aria-pressed={tag === t}
            onClick={() => update({tag: tag === t ? '' : t})}>{t}</button>)}
        </div>
      </details>
    </div>
    <div className="min-w-0">
      <div className="archive-count">
        <span role="status">{filtered.length} article{filtered.length !== 1 && 's'}</span>
        {(category || tag || query) && <button type="button" onClick={reset}>{fr ? 'Réinitialiser les filtres' : 'Reset filters'}</button>}
      </div>
      {!filtered.length && <div className="archive-card">
        <h2>{fr ? 'Aucun article ne correspond à ces filtres' : 'No articles match these filters'}</h2>
        <Link className="portfolio-evidence" href={fr ? '/services' : '/en/services'}>{fr ? 'Voir les services' : 'View services'} →</Link>
      </div>}
      {filtered.map(post => <Link className="archive-card" href={`${fr ? '' : '/en'}/blog/${post.slug}`} key={post.slug}>
        <article>
          <div className="archive-meta">
            <span className="text-primary">{typeName(post.category, locale)}</span>
            <time dateTime={post.date}>{post.date}</time>
            {(post.difficulty || post.severity) && <span>{post.difficulty || post.severity}</span>}
          </div>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <div className="archive-meta">{post.tags.filter(t => t !== post.category && t !== post.difficulty?.toUpperCase()).slice(0,4).map(t => <span key={t}>#{t}</span>)}</div>
        </article>
      </Link>)}
    </div>
  </div>;
}
