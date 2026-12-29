import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import sitemap from '@/app/sitemap';
import { HomePage } from '@/features/home/home-page';
import { getBlogPosts } from '@/lib/markdown';
import { getProjectCaseStudies } from '@/lib/projects';
import { absoluteUrl, locales, localizedPath } from '@/lib/site-url';
import nextConfig from '../next.config';

test('the sitemap lists the portfolio, projects, blog and contact in both languages', () => {
  const urls = new Set(sitemap().map((entry) => entry.url));
  for (const locale of locales) {
    for (const path of ['/', '/projects', '/blog', '/contact']) {
      assert.ok(urls.has(absoluteUrl(locale, path)));
    }
    for (const path of ['/about', '/services', '/cv']) {
      assert.ok(!urls.has(absoluteUrl(locale, path)));
    }
  }
});

test('old services URLs lead to the corresponding project index', async () => {
  const redirects = await nextConfig.redirects?.();
  for (const locale of locales) {
    const source = localizedPath(locale, '/services');
    const destination = localizedPath(locale, '/projects');
    assert.ok(redirects?.some((rule) => rule.source === source && rule.destination === destination));
  }
});

for (const locale of locales) {
  test(`${locale} homepage features published projects and links to the blog`, () => {
    const html = renderToStaticMarkup(createElement(HomePage, { locale }));
    const projects = getProjectCaseStudies(locale);
    const posts = getBlogPosts(locale);
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    const linksTo = (path: string) => hrefs.includes(localizedPath(locale, path));

    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.ok(html.includes('Romain Stride'));
    assert.ok(hrefs.includes('#projects'));
    assert.ok(linksTo('/projects'));
    assert.ok(linksTo('/blog'));
    for (const slug of ['prismasec', 'kfs']) {
      assert.ok(projects.some((project) => project.slug === slug));
      assert.ok(linksTo('/projects/' + slug));
    }
    const featuredPosts = posts.filter((post) => linksTo('/blog/' + post.slug));
    assert.equal(featuredPosts.length, Math.min(3, posts.length));
    assert.ok(!hrefs.some((href) => /\/(services|cv)\b/.test(href)));
  });
}
