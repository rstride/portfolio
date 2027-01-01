import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';

import { GET as frenchCard } from '@/app/og-default.png/route';
import { GET as englishCard } from '@/app/(en)/en/og-default.png/route';
import manifest from '@/app/manifest';
import sitemap from '@/app/sitemap';
import { ArticleFooter } from '@/components/article-footer';
import { HomePage } from '@/features/home/home-page';
import { getBlogPosts } from '@/lib/markdown';
import { buildPageMetadata, pageSeo, personJsonLd, websiteJsonLd } from '@/lib/seo';
import { getProjectCaseStudies } from '@/lib/projects';
import { absoluteUrl, locales, localizedPath } from '@/lib/site-url';
import nextConfig from '../next.config';

test('the site uses the software engineer title consistently in both languages', () => {
  const roles = { en: 'Software Engineer', fr: 'Ingénieur logiciel' };
  for (const locale of locales) {
    const role = roles[locale];
    const home = renderToStaticMarkup(createElement(HomePage, { locale }));
    const byline = renderToStaticMarkup(createElement(ArticleFooter, { locale }));
    assert.ok(home.includes(`class="home-role">${role}</p>`));
    assert.ok(byline.includes(role));
    assert.equal(pageSeo.home[locale].title, `Romain Stride — ${role}`);
    assert.equal(personJsonLd(locale).jobTitle, role);
    assert.equal(websiteJsonLd(locale).description, pageSeo.home[locale].description);
  }
  assert.equal(manifest().name, pageSeo.home.en.title);
});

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

test('favicon frames and install icons have native sizes and a legible mark', async () => {
  const ico = await readFile('app/favicon.ico');
  assert.equal(ico.readUInt16LE(2), 1);
  const sizes = [16, 32, 48, 256];
  assert.equal(ico.readUInt16LE(4), sizes.length);
  for (const [i, size] of sizes.entries()) {
    const entry = 6 + 16 * i;
    const offset = ico.readUInt32LE(entry + 12);
    const length = ico.readUInt32LE(entry + 8);
    assert.equal(ico[entry] || 256, size);
    assert.equal(ico[entry + 1] || 256, size);
    const icon = sharp(ico.subarray(offset, offset + length));
    const { width, height } = await icon.metadata();
    assert.deepEqual([width, height], [size, size]);
    const pixels = await icon.greyscale().removeAlpha().raw().toBuffer();
    assert.ok(pixels.filter((value) => value > 230).length > size * size / 10);
  }

  for (const [file, size] of [
    ['app/icon.png', 512], ['app/apple-icon.png', 180],
    ['public/icon-192.png', 192], ['public/icon-512.png', 512],
  ] as const) {
    const icon = sharp(file);
    const { width, height } = await icon.metadata();
    assert.deepEqual([width, height], [size, size]);
    if (file === 'app/apple-icon.png') assert.ok((await icon.stats()).isOpaque);
  }
});

test('project illustrations render at the expected aspect ratio', async () => {
  for (const project of ['prismasec', 'prismahunt', 'kfs', 'journees-cyber-42']) {
    const { info } = await sharp(`public/projects/${project}-cover.svg`)
      .resize(780).png().toBuffer({ resolveWithObject: true });
    assert.equal(info.height, 250);
  }
});

test('featured blog illustrations render without the animation layers', async () => {
  for (const scene of ['workspace', 'access', 'report']) {
    const cover = sharp(`public/blog/${scene}.svg`);
    const { info } = await cover.png().toBuffer({ resolveWithObject: true });
    assert.deepEqual([info.width, info.height], [800, 400]);
    const { isOpaque, channels } = await cover.stats();
    assert.ok(isOpaque && channels.some(channel => channel.stdev > 25), scene);
  }
});

test('custom project share images have the advertised dimensions', async () => {
  for (const locale of locales) {
    for (const project of getProjectCaseStudies(locale)) {
      if (!project.ogImage) continue;
      const { width, height } = await sharp('public' + project.ogImage).metadata();
      assert.deepEqual([width, height], [1200, 630], project.ogImage);
    }
  }
});

test('PrismaHunt has a transparent logo and a custom share image', async () => {
  const project = getProjectCaseStudies('en').find(({ slug }) => slug === 'prismahunt');
  assert.ok(project?.ogImage);
  const logo = await sharp('public/projects/prismahunt.webp').stats();
  assert.ok(!logo.isOpaque);
  assert.equal(logo.channels[3].max, 255);
});

test('both homepages share a localized, renderable PNG', async () => {
  const cards = { fr: frenchCard, en: englishCard };
  const labels: Buffer[] = [];
  for (const locale of locales) {
    const metadata = buildPageMetadata({ locale, ...pageSeo.home[locale] });
    const images = metadata.openGraph?.images;
    assert.ok(Array.isArray(images));
    const card = images[0];
    assert.ok(typeof card === 'object' && 'url' in card);
    assert.equal(card.url, absoluteUrl(locale, '/og-default.png'));

    const response = await cards[locale]();
    assert.match(response.headers.get('content-type') ?? '', /^image\/png/);
    const bytes = Buffer.from(await response.arrayBuffer());
    const { width, height, format } = await sharp(bytes).metadata();
    assert.deepEqual({ width, height, format }, { width: 1200, height: 630, format: 'png' });
    const label = await sharp(bytes).extract({ left: 80, top: 96, width: 600, height: 420 })
      .greyscale().raw().toBuffer();
    assert.ok(label.some((value) => value < 60), 'the share card contains visible text');
    labels.push(label);

    // The middle of the portrait should contain photo detail, even if the
    // renderer silently drops an image and leaves its frame in place.
    const portrait = await sharp(bytes).extract({ left: 825, top: 215, width: 200, height: 200 })
      .resize(64, 64).greyscale().removeAlpha().raw().toBuffer();
    assert.ok(new Set(portrait).size > 100, 'the share card contains a portrait');
  }
  assert.ok(!labels[0].equals(labels[1]), 'the French and English captions differ');
});

for (const locale of locales) {
  test(`${locale} homepage introduces the engineer and keeps featured projects in their section`, () => {
    const home = renderToStaticMarkup(createElement(HomePage, { locale }));
    const hero = home.match(/<section class="home-hero [\s\S]*?<\/section>/)?.[0];
    assert.ok(hero);
    const intro = hero.match(/<p class="home-intro">(.+?)<\/p>/)?.[1];
    assert.ok(intro);
    assert.match(intro, locale === 'fr' ? /Je .+sécurité/ : /I .+security/);
    assert.doesNotMatch(hero, /PrismaSec|PrismaHunt/i);
    assert.doesNotMatch(intro, /kernel|noyau|KFS|\b42\b|full[ -]?stack/i);
    assert.doesNotMatch(pageSeo.home[locale].description, /PrismaSec|PrismaHunt/i);
    const section = home.match(/<section [^>]*id="projects"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section);
    for (const slug of ['prismasec', 'prismahunt']) {
      assert.ok(section.includes(localizedPath(locale, '/projects/' + slug)));
    }
    const cards = [...section.matchAll(/<h3>([^<]+)<\/h3>/g)].map((match) => match[1]);
    assert.deepEqual(cards, ['PrismaSec', 'PrismaHunt']);
    assert.doesNotMatch(home, /\/projects\/kfs|Kernel From Scratch|\bKFS\b/);
  });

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
    const featured = projects.filter((project) => project.featured);
    assert.deepEqual(featured.map(({ slug }) => slug), ['prismasec', 'prismahunt']);
    for (const { slug, featured } of projects) {
      assert.equal(linksTo('/projects/' + slug), Boolean(featured));
    }
    const featuredPosts = posts.filter((post) => linksTo('/blog/' + post.slug));
    assert.equal(featuredPosts.length, Math.min(3, posts.length));
    assert.ok(!hrefs.some((href) => /\/(services|cv)\b/.test(href)));
  });
}
