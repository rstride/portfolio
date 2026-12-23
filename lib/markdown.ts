import { AsyncLocalStorage } from 'node:async_hooks';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';

export const contentDirectory = path.join('content', 'blog');

// Omitted directory arguments read this root. Production leaves it at content/blog.
export class BlogContent {
  private static readonly directories = new AsyncLocalStorage<string>();
  private static readonly readCounts = new AsyncLocalStorage<Map<string, number>>();

  static directory(): string {
    return BlogContent.directories.getStore() ?? contentDirectory;
  }

  static using<T>(directory: string, run: () => T): T {
    return BlogContent.directories.run(directory, run);
  }

  static recordRead(file: string): void {
    const counts = BlogContent.readCounts.getStore();
    if (!counts) return;
    counts.set(file, (counts.get(file) ?? 0) + 1);
  }

  static countingReads<T>(run: () => T): { result: T; reads: Map<string, number> } {
    const reads = new Map<string, number>();
    const result = BlogContent.readCounts.run(reads, run);
    return { result, reads };
  }

  static fingerprint(directory: string): string {
    const records: string[] = [];

    const walk = (dir: string, prefix: string) => {
      if (!fs.existsSync(dir)) return;
      const entries = fs.readdirSync(dir, { withFileTypes: true })
        .sort((left, right) => left.name.localeCompare(right.name));
      for (const entry of entries) {
        const relative = `${prefix}/${entry.name}`;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full, relative);
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
          const stat = fs.statSync(full, { bigint: true });
          // A same-tick rewrite can keep mtimeNs, so size is part of the key too.
          records.push(`${relative}:${stat.mtimeNs}:${stat.size}`);
        }
      }
    };

    walk(path.join(directory, 'fr'), 'fr');
    walk(path.join(directory, 'en'), 'en');
    return records.join('\n');
  }
}

export interface BlogPostMeta {
  id: string;
  title: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  date: string;
  updated?: string;
  retired?: string;
  tags: string[];
  category?: string;
  platform?: string;
  target_os?: string;
  severity?: string;
  difficulty?: string;
  icon: string;
  author: string;
  published?: boolean;
  featured?: boolean;
  slug: string;
  content?: string;
}

interface LoadedBlogPost extends BlogPostMeta {
  content: string;
}

type BlogPostFrontmatter = Omit<BlogPostMeta, 'slug' | 'content'>;

export function normalizeExcerpt(excerpt: string): string {
  return excerpt
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isPublished(post: Pick<BlogPostFrontmatter, 'published'>): boolean {
  return post.published !== false;
}

export function normalizeBlogPost(
  slug: string,
  content: string,
  frontmatter: BlogPostFrontmatter,
): LoadedBlogPost | null {
  if (!isPublished(frontmatter)) {
    return null;
  }

  return {
    ...frontmatter,
    excerpt: normalizeExcerpt(frontmatter.excerpt),
    slug,
    content,
  };
}

export async function markdownToHtml(markdown: string, locale: 'fr' | 'en' = 'fr') {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: 'aurora-x',
      keepBackground: true,
    })
    .use(rehypeSlug)
    .use(rehypeStringify)
    .process(markdown);
  const label = locale === 'fr' ? 'Tableau' : 'Table';
  const hint = locale === 'fr' ? 'Faire défiler horizontalement →' : 'Scroll horizontally →';
  let index = 0;
  return result.toString().replace(/<table>/g, () =>
    `<div class="table-scroll" role="region" tabindex="0" aria-label="${label} ${++index}" data-hint="${hint}"><table>`
  ).replaceAll('</table>', '</table></div>');
}

export function sectionHeadings(html: string) {
  return Array.from(html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g), ([, id, heading]) => ({
    id, title: heading.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&#x26;', '&'),
  }));
}

export function getBlogPosts(locale: 'fr' | 'en', directory: string = BlogContent.directory()): BlogPostMeta[] {
  const localeDir = path.join(directory, locale);
  
  if (!fs.existsSync(localeDir)) {
    return [];
  }
  // Recursively find all .md files under the locale directory
  function gatherFiles(dir: string): string[] {
    const results: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...gatherFiles(full));
      else if (entry.isFile() && entry.name.endsWith('.md')) results.push(full);
    }
    return results;
  }

  const files = gatherFiles(localeDir);
  const allPostsData = files.map(fullPath => {
    const fileName = path.basename(fullPath);
    const slug = fileName.replace(/\.md$/, '');
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    BlogContent.recordRead(fullPath);
    const matterResult = matter(fileContents);

    return normalizeBlogPost(
      slug,
      matterResult.content,
      matterResult.data as BlogPostFrontmatter,
    );
  });

  const visiblePosts = allPostsData.filter((post): post is LoadedBlogPost => post !== null);

  function parseDateValue(d: any) {
    if (!d) return -Infinity;
    const v = Date.parse(String(d));
    return Number.isFinite(v) ? v : -Infinity;
  }

  return visiblePosts.sort((a, b) => {
    const ta = parseDateValue(a.date);
    const tb = parseDateValue(b.date);
    return tb - ta; // descending
  });
}

export function getBlogPostBySlug(slug: string, locale: 'fr' | 'en', directory: string = BlogContent.directory()) {
  const localeDir = path.join(directory, locale);
  if (!fs.existsSync(localeDir)) return null;

  // search recursively for the slug file
  function findFile(dir: string): string | null {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        const found = findFile(full);
        if (found) return found;
      } else if (entry.isFile() && entry.name === `${slug}.md`) {
        return full;
      }
    }
    return null;
  }

  const fullPath = findFile(localeDir);
  if (!fullPath) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  const post = normalizeBlogPost(
    slug,
    matterResult.content,
    matterResult.data as BlogPostFrontmatter,
  );

  if (!post) return null;

  const { slug: postSlug, content, ...meta } = post;
  return { slug: postSlug, meta, content };
}

export class BlogPairing {
  static unpairedPublishedSlugs(directory: string = contentDirectory): string[] {
    const published = (locale: 'fr' | 'en') => new Set(getBlogPosts(locale, directory).map((post) => post.slug));
    const french = published('fr');
    const english = published('en');
    const missing: string[] = [];

    for (const slug of french) {
      if (!english.has(slug)) missing.push(`fr/${slug}.md`);
    }

    for (const slug of english) {
      if (!french.has(slug)) missing.push(`en/${slug}.md`);
    }

    return missing.sort();
  }
}
