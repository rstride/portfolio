import type { Metadata } from 'next';

import { absoluteUrl, locales, localizedPath, type Locale } from '@/lib/site-url';

export type BlogSlugIndex = Record<Locale, readonly string[]>;

export class BlogAlternates {
  private static readonly indexes = new Map<string, { fingerprint: string; index: BlogSlugIndex }>();

  static publishedSlugIndex(
    load: (locale: Locale) => readonly { slug: string }[],
  ): BlogSlugIndex {
    return {
      fr: load('fr').map((post) => post.slug),
      en: load('en').map((post) => post.slug),
    };
  }

  static cachedIndex(
    directory: string,
    fingerprint: string,
    load: (locale: Locale) => readonly { slug: string }[],
  ): BlogSlugIndex {
    const cached = this.indexes.get(directory);
    if (cached?.fingerprint === fingerprint) return cached.index;

    const index = this.publishedSlugIndex(load);
    this.indexes.set(directory, { fingerprint, index });
    return index;
  }

  static availableLocales(slug: string, index: BlogSlugIndex): Locale[] {
    return locales.filter((locale) => index[locale].includes(slug));
  }

  static languageMap(path: string, available: readonly Locale[]): Record<string, string> {
    const languages: Record<string, string> = {};

    for (const locale of locales) {
      if (available.includes(locale)) {
        languages[locale] = absoluteUrl(locale, path);
      }
    }

    const fallback = available.includes('fr') ? 'fr' : available[0];
    if (fallback) {
      languages['x-default'] = absoluteUrl(fallback, path);
    }

    return languages;
  }

  static forPost(
    slug: string,
    locale: Locale,
    index: BlogSlugIndex,
  ): NonNullable<Metadata['alternates']> {
    const path = `/blog/${slug}`;

    return {
      canonical: absoluteUrl(locale, path),
      languages: this.languageMap(path, this.availableLocales(slug, index)),
    };
  }

  static sitemapLanguages(slug: string, index: BlogSlugIndex): Record<string, string> {
    return this.languageMap(`/blog/${slug}`, this.availableLocales(slug, index));
  }

  static slugFromBlogPath(path: string): string | null {
    return /^\/blog\/([a-z0-9-]+)$/.exec(path)?.[1] ?? null;
  }

  static slugFromPathname(pathname: string): string | null {
    return /^\/(?:en\/)?blog\/([a-z0-9-]+)$/.exec(pathname)?.[1] ?? null;
  }

  static languageSwitchPath(pathname: string, index: BlogSlugIndex): string {
    const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
    const target: Locale = isEnglish ? 'fr' : 'en';
    const slug = this.slugFromPathname(pathname);

    if (slug && !index[target].includes(slug)) {
      return localizedPath(target, '/blog');
    }

    const unlocalized = isEnglish ? (pathname.replace(/^\/en/, '') || '/') : pathname;
    return localizedPath(target, unlocalized);
  }
}
