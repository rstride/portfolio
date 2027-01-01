import { getBlogPosts } from '@/lib/markdown';
import type { Locale } from '@/lib/site-url';
import { searchText, type ArchivePost } from './archive';

// Keep article bodies out of the archive's initial HTML and React payload.
export function archivePosts(locale: Locale): ArchivePost[] {
  return getBlogPosts(locale).map(({ slug, id, category, title, date, excerpt, tags, featured, difficulty, severity }) =>
    ({ slug, id, category, title, date, excerpt, tags, featured, difficulty, severity }));
}

export function searchIndex(locale: Locale) {
  const entries = getBlogPosts(locale).map(post => [post.slug, searchText(post.content ?? '')]);
  return Response.json(Object.fromEntries(entries), { headers: { 'X-Robots-Tag': 'noindex' } });
}
