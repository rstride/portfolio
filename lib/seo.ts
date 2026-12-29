import type { Metadata } from 'next';
import { profile } from '@/lib/profile';
import { BlogContent, getBlogPosts, type BlogPostMeta } from '@/lib/markdown';
import type { ProjectCaseStudyMeta } from '@/lib/projects';
import { BlogAlternates } from '@/lib/blog-alternates';
import { absoluteUrl, locales, siteUrl, type Locale } from '@/lib/site-url';

export { absoluteUrl, locales, localizedPath, siteUrl, type Locale } from '@/lib/site-url';

export const siteName = profile.name;
export function defaultOgImage(locale: Locale) {
  return absoluteUrl(locale, '/og-default.png');
}

function defaultOgImageAlt(locale: Locale) {
  return `${siteName} — ${profile[locale].role}`;
}

export const localeLabels: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};

const ogLocales: Record<Locale, string> = {
  fr: 'fr_FR',
  en: 'en_US',
};

export const pageSeo = {
  home: {
    fr: {
      title: 'Romain Stride — Développeur full-stack et pentester',
      description:
        'Découvrez mon travail sur PrismaSec, mon noyau x86 en Rust et mes recherches en sécurité des API. Parlons d’un poste en développement ou en cybersécurité.',
      path: '/',
    },
    en: {
      title: 'Romain Stride — Full-stack Developer and Pentester',
      description:
        'Explore my work on PrismaSec, my x86 kernel in Rust and my API security research. Get in touch about a software or cybersecurity role.',
      path: '/',
    },
  },
  projects: {
    fr: {
      title: 'Projets développement & sécurité | Romain Stride',
      description: 'Découvrez PrismaSec, les journées cybersécurité de 42 Perpignan et KFS, mon noyau x86 en Rust : développement, transmission et ingénierie sécurité.',
      path: '/projects',
      image: '/projects/prismasec-og.png',
      imageAlt: 'PrismaSec : développement et ingénierie sécurité',
    },
    en: {
      title: 'Development & Security Projects | Romain Stride',
      description: 'Explore PrismaSec, the 42 Perpignan Cybersecurity Days, and KFS, my Rust x86 kernel: software development, knowledge sharing, and security engineering.',
      path: '/projects',
      image: '/projects/prismasec-og.png',
      imageAlt: 'PrismaSec: development and security engineering',
    },
  },
  blog: {
    fr: {
      title: 'Guides, recherche et write-ups cybersécurité | Romain Stride',
      description:
        'Guides pratiques, write-ups et notes de recherche en sécurité offensive sur web, API, cloud, Linux et exploitation.',
      path: '/blog',
    },
    en: {
      title: 'Security Guides, Research and Write-ups | Romain Stride',
      description:
        'Practical guides, technical write-ups, and offensive security research notes on web, API, cloud, Linux, and exploitation topics.',
      path: '/blog',
    },
  },
  contact: {
    fr: {
      title: 'Contact — Pentest & développement | Romain Stride',
      description:
        'Contactez Romain Stride pour un poste en pentest ou en développement full-stack ou pour échanger sur un projet ou un article.',
      path: '/contact',
    },
    en: {
      title: 'Contact — Pentesting & Development | Romain Stride',
      description:
        'Contact Romain Stride about a pentesting or full-stack development role, a project or a blog post.',
      path: '/contact',
    },
  },
  privacy: {
    fr: {
      title: 'Politique de confidentialité | Romain Stride',
      description: 'Politique de confidentialité du portfolio Romain Stride.',
      path: '/privacy',
    },
    en: {
      title: 'Privacy Policy | Romain Stride',
      description: 'Privacy policy for the Romain Stride portfolio.',
      path: '/privacy',
    },
  },
} as const;

function assetUrl(url: string): string {
  return url.startsWith('http://') || url.startsWith('https://') ? url : `${siteUrl}${url}`;
}

export function alternatesFor(
  path: string,
  locale: Locale,
): NonNullable<Metadata['alternates']> {
  const slug = BlogAlternates.slugFromBlogPath(path);

  if (slug) {
    const directory = BlogContent.directory();
    return BlogAlternates.forPost(
      slug,
      locale,
      BlogAlternates.cachedIndex(
        directory,
        BlogContent.fingerprint(directory),
        (candidate) => getBlogPosts(candidate, directory),
      ),
    );
  }

  return {
    canonical: absoluteUrl(locale, path),
    languages: BlogAlternates.languageMap(path, locales),
  };
}

export function sitemapLanguagesFor(path: string): Record<string, string> {
  const slug = BlogAlternates.slugFromBlogPath(path);

  if (!slug) {
    return BlogAlternates.languageMap(path, locales);
  }

  const directory = BlogContent.directory();
  return BlogAlternates.sitemapLanguages(
    slug,
    BlogAlternates.cachedIndex(
      directory,
      BlogContent.fingerprint(directory),
      (candidate) => getBlogPosts(candidate, directory),
    ),
  );
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = defaultOgImage(locale),
  imageAlt = defaultOgImageAlt(locale),
  noIndex = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(locale, path);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: alternatesFor(path, locale),
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
      locale: ogLocales[locale],
      alternateLocale: locales.filter((candidate) => candidate !== locale).map((candidate) => ogLocales[candidate]),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function getPostSeo(post: BlogPostMeta, locale: Locale) {
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: post.ogImage || defaultOgImage(locale),
    imageAlt: post.ogImageAlt || (post.ogImage ? post.title : defaultOgImageAlt(locale)),
  };
}

export function buildProjectMetadata(locale: Locale, project: ProjectCaseStudyMeta): Metadata {
  return buildPageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: project.seoTitle || `${project.title} | ${siteName}`,
    description: project.seoDescription || project.summary,
    image: project.ogImage || defaultOgImage(locale),
    imageAlt: project.ogImage ? project.coverAlt : defaultOgImageAlt(locale),
  });
}

export function buildArticleMetadata({
  locale,
  post,
}: {
  locale: Locale;
  post: BlogPostMeta;
}): Metadata {
  const seo = getPostSeo(post, locale);
  const path = `/blog/${post.slug}`;
  const url = absoluteUrl(locale, path);
  const alternates = alternatesFor(path, locale);
  const alternateLocale = locales
    .filter((candidate) => candidate !== locale && alternates.languages?.[candidate])
    .map((candidate) => ogLocales[candidate]);

  return {
    metadataBase: new URL(siteUrl),
    title: `${seo.title} | ${siteName}`,
    description: seo.description,
    alternates,
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: 'article',
      url,
      siteName,
      authors: [post.author],
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      tags: post.tags,
      locale: ogLocales[locale],
      alternateLocale: alternateLocale.length > 0 ? alternateLocale : undefined,
      images: [
        {
          url: seo.image,
          width: 1200,
          height: 630,
          alt: seo.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.image],
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: ['fr-FR', 'en-US'],
    description: pageSeo.home.fr.description,
    publisher: {
      '@id': `${siteUrl}/#person`,
    },
  };
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: siteName,
    url: siteUrl,
    jobTitle: ['Software Developer', 'Pentester', 'PrismaSec Founder'],
    sameAs: [profile.github, profile.linkedin, 'https://prismasec.fr'],
    knowsAbout: [
      'Software development',
      'Security engineering',
      'Systems programming',
      'Web application penetration testing',
      'API security',
      'Full-stack development',
      'TypeScript',
      'Next.js',
      'Rust',
      'Cloud security',
      'Offensive security',
    ],
  };
}

export function articleJsonLd(post: BlogPostMeta, locale: Locale) {
  const seo = getPostSeo(post, locale);
  const path = `/blog/${post.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(locale, path)}#article`,
    headline: seo.title,
    description: seo.description,
    image: assetUrl(seo.image),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      '@id': `${siteUrl}/#person`,
    },
    publisher: {
      '@id': `${siteUrl}/#person`,
    },
    mainEntityOfPage: absoluteUrl(locale, path),
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    keywords: post.tags.join(', '),
  };
}

export function breadcrumbJsonLd(locale: Locale, items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}
