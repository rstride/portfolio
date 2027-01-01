'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search, X } from 'lucide-react';

import { archivePage, matchesPost, pageSize, type ArchivePost } from '@/features/blog/archive';
import { ArticleCard } from '@/features/blog/article-card';
import { TopicFilter } from '@/features/blog/topic-filter';
import { articleTypes, typeName } from '@/lib/article-types';
import { localizedPath, type Locale } from '@/lib/site-url';

export { matchesPost };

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
  url.searchParams.delete('page');
  for (const [key, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href === location.href) return;
  if ('page' in filters) history.pushState(null, '', url);
  else history.replaceState(null, '', url);
  window.dispatchEvent(new Event('archive-change'));
}

function useArticleText(locale: Locale, searching: boolean) {
  const [index, setIndex] = useState<{ locale: Locale; data: Record<string, string> | null }>();
  useEffect(() => {
    if (!searching || index?.locale === locale) return;
    const controller = new AbortController();
    fetch(localizedPath(locale, '/blog/search.json'), { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Article index unavailable');
        return response.json();
      })
      .then(data => { if (!controller.signal.aborted) setIndex({ locale, data }); })
      .catch(() => { if (!controller.signal.aborted) setIndex({ locale, data: null }); });
    return () => controller.abort();
  }, [searching, index, locale]);
  return { text: index?.locale === locale ? index.data : undefined, retry: () => setIndex(undefined) };
}

const dates = {
  fr: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
};

export function BlogList({ posts, locale }: { posts: ArchivePost[]; locale: Locale }) {
  const fr = locale === 'fr';
  const params = new URLSearchParams(useSyncExternalStore(subscribe, () => location.search, () => ''));
  const query = params.get('q') ?? '';
  const category = articleTypes.find(type => type === params.get('category')) ?? '';
  const topic = params.get('tag') ?? '';
  const tag = topic && !articleTypes.includes(topic) && posts.some(post => post.tags.includes(topic)) ? topic : '';
  const searching = Boolean(query.trim());
  const filtering = Boolean(category || tag || searching);
  const { text, retry } = useArticleText(locale, searching);
  const loading = searching && text === undefined;
  // Counts for each filter include all the other active filters.
  const tagged = posts.filter(post => matchesPost(post, '', tag, query, text?.[post.slug]));
  const filtered = category ? tagged.filter(post => post.category === category) : tagged;
  const topicPosts = tag
    ? posts.filter(post => matchesPost(post, category, '', query, text?.[post.slug]))
    : filtered;
  const { featured, articles, pages, page } = archivePage(filtered, filtering, params.get('page'));
  const highlights = featured.length > 0 && page === 1;
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const first = (page - 1) * pageSize;

  function goToPage(number: number) {
    update({ page: number === 1 ? '' : String(number) });
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }

  return (
    <div className="archive">
      <div className="archive-tools">
        <div className="archive-types" role="group" aria-label={fr ? 'Type d’article' : 'Article type'}>
          {['', ...articleTypes].map(type => (
            <button key={type} type="button" aria-pressed={category === type} onClick={() => update({ category: type })}>
              {typeName(type, locale, true)}
              <span aria-hidden="true">{type ? tagged.filter(post => post.category === type).length : tagged.length}</span>
            </button>
          ))}
        </div>
        <div className="archive-actions">
          <div className="archive-search">
            <label className="sr-only" htmlFor={'blog-search-' + locale}>{fr ? 'Rechercher un article' : 'Search articles'}</label>
            <Search size={18} aria-hidden />
            <input id={'blog-search-' + locale} ref={search} type="search" value={query} onChange={e => update({ q: e.target.value })}
              placeholder={fr ? 'Rechercher…' : 'Search articles'} />
          </div>
          <TopicFilter locale={locale} posts={topicPosts} selected={tag} onSelect={tag => update({ tag })} />
        </div>
      </div>

      <section className="archive-highlights" aria-labelledby={highlights ? 'featured-title' : undefined} hidden={!highlights}>
        {highlights && <>
          <h2 id="featured-title">{fr ? 'À la une' : 'Featured'}</h2>
          <div className="archive-selection">
            {featured.map(post => <ArticleCard key={post.slug} post={post} date={dates[locale]} locale={locale} featured />)}
          </div>
        </>}
      </section>

      <section className="archive-results" aria-labelledby="archive-title" hidden={!articles.length && highlights}>
        <div className="archive-count">
          <h2 id="archive-title" tabIndex={-1} ref={heading}>
            {filtering ? (fr ? 'Résultats' : 'Results') : (fr ? 'Archives' : 'Archive')}
            {pages > 1 && <span className="sr-only"> {fr ? `Page ${page} sur ${pages}` : `Page ${page} of ${pages}`}</span>}
          </h2>
          <span role="status" aria-atomic="true">
            {loading ? (fr ? 'Recherche…' : 'Searching…') : (
              <><span key={articles.length}>{articles.length}</span> article{articles.length !== 1 && 's'}</>
            )}
          </span>
          {tag && <button type="button" className="archive-topic" onClick={() => { update({ tag: '' }); search.current?.focus(); }}>
            <span className="sr-only">{fr ? 'Retirer le sujet' : 'Remove topic'} </span>{tag}<X size={15} aria-hidden />
          </button>}
          {filtering && <button type="button" className="archive-reset"
            aria-label={fr ? 'Réinitialiser les filtres' : 'Reset filters'}
            onClick={() => { update({ category: '', tag: '', q: '' }); search.current?.focus(); }}>
            <RotateCcw size={18} aria-hidden />
            <span>{fr ? 'Réinitialiser' : 'Reset filters'}</span>
          </button>}
        </div>
        {searching && text === null && <p role="status" className="archive-warning">
          {fr ? 'Recherche limitée aux titres, résumés, identifiants et sujets.' : 'Searching titles, summaries, IDs and topics only.'}{' '}
          <button type="button" onClick={retry}>{fr ? 'Réessayer' : 'Retry'}</button>
        </p>}
        {!articles.length && !loading && <div className="archive-empty">
          <h3>{fr ? 'Aucun article trouvé' : 'No articles found'}</h3>
          <p>{fr ? 'Essayez un autre mot-clé ou retirez un filtre.' : 'Try a different search term or remove a filter.'}</p>
        </div>}
        <div className="archive-list">
          {articles.map((post, index) => (
            <ArticleCard key={post.slug} post={post} date={dates[locale]} locale={locale}
              onPage={index >= first && index < first + pageSize} />
          ))}
        </div>
        {pages > 1 && <nav className="archive-pages" aria-label={fr ? 'Pages du blog' : 'Blog pages'}>
          <button type="button" disabled={page === 1} aria-label={fr ? 'Page précédente' : 'Previous page'}
            onClick={() => goToPage(page - 1)}><ArrowLeft size={18} aria-hidden /></button>
          {Array.from({ length: pages }, (_, i) => i + 1).map(number => (
            <button type="button" key={number} aria-label={'Page ' + number} aria-current={page === number ? 'page' : undefined}
              onClick={() => goToPage(number)}>{number}</button>
          ))}
          <button type="button" disabled={page === pages} aria-label={fr ? 'Page suivante' : 'Next page'}
            onClick={() => goToPage(page + 1)}><ArrowRight size={18} aria-hidden /></button>
        </nav>}
      </section>
    </div>
  );
}
