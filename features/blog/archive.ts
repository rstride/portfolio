import type { BlogPostMeta } from '@/lib/markdown';

export type ArchivePost = Pick<BlogPostMeta,
  'slug' | 'id' | 'category' | 'title' | 'date' | 'excerpt' | 'tags' | 'featured' | 'difficulty' | 'severity'
>;

export function searchText(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function matchesPost(
  post: ArchivePost & { content?: string },
  category: string,
  tag: string,
  query: string,
  indexedText?: string,
) {
  if (category && post.category !== category) return false;
  if (tag && !post.tags.includes(tag)) return false;
  const term = searchText(query.trim());
  return !term || [post.id, post.title, post.excerpt, ...post.tags].some(value => searchText(value).includes(term))
    || (indexedText ?? searchText(post.content ?? '')).includes(term);
}

export const pageSize = 12;

// The opening selection and chronological list are disjoint. A filter
// searches every article, including the ones featured on the first page.
export function archivePage(posts: ArchivePost[], filtering: boolean, requested: string | null) {
  const featured = filtering ? [] : posts.filter(post => post.featured).slice(0, 3);
  const articles = posts.filter(post => !featured.includes(post));
  const pages = Math.max(1, Math.ceil(articles.length / pageSize));
  const page = Number(requested);
  return { featured, articles, pages, page: Number.isInteger(page) && page >= 1 && page <= pages ? page : 1 };
}
