import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

import nextConfig from '../next.config';
import sitemap from '@/app/sitemap';
import { getProjectCaseStudies, getProjectCaseStudyBySlug, projectsDirectory } from '@/lib/projects';
import { profile } from '@/lib/profile';
import { buildProjectMetadata, defaultOgImage } from '@/lib/seo';
import { generateMetadata as frenchMetadata, generateStaticParams as frenchParams } from '@/app/(fr)/projects/[slug]/page';
import { generateMetadata as englishMetadata, generateStaticParams as englishParams } from '@/app/(en)/en/projects/[slug]/page';
import { ProjectsPage } from '@/features/projects/projects-page';
import { ProjectPage } from '@/features/projects/project-page';
import { projectsContent } from '@/features/projects/projects-content';

const isNotFound = (error: unknown) => error instanceof Error && 'digest' in error && error.digest === 'NEXT_HTTP_ERROR_FALLBACK;404';
const publishedSlugs = ['prismasec', 'prismahunt', 'kfs', 'journees-cybersecurite-42-perpignan'];

test('published projects have matching localized slugs and static pages', () => {
  const french = getProjectCaseStudies('fr');
  const english = getProjectCaseStudies('en');
  assert.deepEqual(french.map(({ slug }) => slug), publishedSlugs);
  assert.deepEqual(english.map(({ slug }) => slug), publishedSlugs);
  assert.equal(french.find(({ slug }) => slug === 'prismasec')?.role, 'Fondateur, CEO & Lead Engineer');
  assert.equal(english.find(({ slug }) => slug === 'prismasec')?.role, 'Founder, CEO & Lead Engineer');
  assert.deepEqual(frenchParams(), publishedSlugs.map((slug) => ({ slug })));
  assert.deepEqual(englishParams(), publishedSlugs.map((slug) => ({ slug })));
});

test('project lookup rejects missing and unsafe slugs', () => {
  assert.equal(getProjectCaseStudyBySlug('fr', 'missing'), null);
  assert.equal(getProjectCaseStudyBySlug('fr', '../prismasec'), null);
  assert.ok(getProjectCaseStudyBySlug('fr', 'prismasec'));
});

test('the gallery and detail pages describe the work without first-person claims', () => {
  for (const locale of ['en', 'fr'] as const) {
    const firstPerson = locale === 'fr'
      ? /(?:^|[^\p{L}])(?:(?:je|moi|mon|ma|mes)(?!\p{L})|j[’'])/iu
      : /\b(?:I|my)\b(?!\/)/i;
    assert.doesNotMatch(projectsContent[locale].intro, firstPerson);
    for (const slug of publishedSlugs) {
      const project = getProjectCaseStudyBySlug(locale, slug);
      assert.ok(project);
      const prose = project.content.replace(/\]\([^)]+\)/g, ']');
      for (const copy of [project.summary, project.intro, project.category, project.seoDescription, prose]) {
        assert.doesNotMatch(copy ?? '', firstPerson, `${locale}/${slug}`);
      }
    }
  }
});

test('detail pages have their own introduction and working section links in each language', async () => {
  for (const locale of ['en', 'fr'] as const) {
    const gallery = renderToStaticMarkup(ProjectsPage({ locale }));
    for (const slug of publishedSlugs) {
      const project = getProjectCaseStudyBySlug(locale, slug)!;
      assert.ok(project.intro && project.category, slug);
      assert.notEqual(project.intro, project.summary);
      const html = renderToStaticMarkup(await ProjectPage({ locale, slug }));
      const intro = renderToStaticMarkup(project.intro);
      assert.ok(html.includes(intro) && !gallery.includes(intro), slug);
      assert.ok(gallery.includes(renderToStaticMarkup(project.summary)), slug);
      const sections = [...html.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]);
      const links = [...html.matchAll(/href="#([^"]+)"/g)].map(match => decodeURIComponent(match[1]));
      assert.ok(links.length);
      for (const target of links) assert.ok(html.includes(`id="${target}"`), target);
      for (const id of sections) {
        if (id !== 'demo-heading') assert.ok(links.includes(id), id);
      }
    }
  }
});

test('PrismaSec identifies the fictional example and links to the localised public report', () => {
  for (const locale of ['en', 'fr'] as const) {
    const { content } = getProjectCaseStudyBySlug(locale, 'prismasec')!;
    assert.match(content, locale === 'fr' ? /rapport fictif/ : /fictional report/);
    assert.ok(content.includes('https://prismasec.fr/' + locale + '/resources/exemple-rapport'));
  }
});

test('PrismaHunt credits the solo project in both languages and keeps its source private', () => {
  for (const locale of ['en', 'fr'] as const) {
    const project = getProjectCaseStudyBySlug(locale, 'prismahunt');
    assert.ok(project);
    assert.equal(project.title, 'PrismaHunt');
    assert.equal(project.role, locale === 'en' ? 'Creator and sole developer' : 'Créateur et seul développeur');
    assert.match(project.summary, locale === 'en' ? /penetration testing/ : /tests d’intrusion/);
    assert.match(project.summary, /bug bounty/);
    assert.equal(project.externalUrl, undefined);
    assert.doesNotMatch(project.content, /github\.com/i);
  }
});

test('KFS covers the interactive system, ten milestones and the QEMU storage tests', () => {
  for (const locale of ['en', 'fr'] as const) {
    const kernel = getProjectCaseStudyBySlug(locale, 'kfs');
    assert.ok(kernel);
    assert.match(kernel.summary, /ext2/);
    assert.match(kernel.summary, /KFS X/);
    assert.match(kernel.content, locale === 'fr' ? /dix étapes/ : /ten milestones/);
    assert.match(kernel.content, /WebAssembly/);
    assert.match(kernel.content, /QEMU/);
    assert.ok(kernel.content.includes('](#demo)'));
    assert.ok(kernel.content.includes('/kfs_x/tests/fs_test.py'));
  }
});

test('gallery and list share one set of local project links and a KFS demo entry', () => {
  for (const locale of ['en', 'fr'] as const) {
    const prefix = locale === 'en' ? '/en' : '';
    const html = renderToStaticMarkup(ProjectsPage({ locale }));
    assert.match(html, /type="radio"[^>]+value="gallery"/);
    assert.match(html, /type="radio"[^>]+value="list"/);
    assert.equal(html.match(/<article /g)?.length, publishedSlugs.length);
    assert.equal(html.match(/class="work-art"/g)?.length, publishedSlugs.length);
    for (const slug of publishedSlugs) {
      assert.equal(html.split('href="' + prefix + '/projects/' + slug + '"').length - 1, 1);
    }
    assert.ok(html.includes('href="' + prefix + '/projects/kfs#demo"'));
    assert.doesNotMatch(html, /<iframe|libv86|machine\/disk/);
  }
});

test('Cyber Days includes the programme, co-organisers and photo credits in both languages', async () => {
  const slug = 'journees-cybersecurite-42-perpignan';
  for (const locale of ['en', 'fr'] as const) {
    const project = getProjectCaseStudyBySlug(locale, slug)!;
    const images = buildProjectMetadata(locale, project).openGraph?.images;
    assert.ok(Array.isArray(images));
    const image = images[0];
    assert.ok(typeof image === 'object' && 'url' in image);
    assert.equal(image.url, '/projects/journees-cyber-42-og.jpg');
    assert.match(image.alt ?? '', locale === 'en' ? /flag.*42 Perpignan/ : /Drapeau.*42 Perpignan/);
    const html = renderToStaticMarkup(await ProjectPage({ locale, slug }));
    assert.match(html, /journees-cyber-42-conference\.jpg/);
    assert.ok(html.includes(project.coverAlt));
    const programme = html.match(/<tbody>([\s\S]+?)<\/tbody>/)?.[1];
    assert.ok(programme);
    assert.equal(programme.match(/<tr>/g)?.length, 6);
    for (const speaker of ['Romain Stride', 'Yacine Sabri']) assert.ok(programme.includes(speaker));
    for (const photographer of ['Théo Bahin', 'Matthieu Ouvrard']) assert.ok(html.includes(photographer));
  }
});

test('the KFS article has a preview and loads no emulator until requested', async () => {
  for (const locale of ['en', 'fr'] as const) {
    const html = renderToStaticMarkup(await ProjectPage({ locale, slug: 'kfs' }));
    assert.match(html, /id="demo"/);
    assert.match(html, /preview\.png/);
    assert.match(html, locale === 'en' ? /Run demo/ : /Lancer la démo/);
    assert.match(html, /github\.com\/rstride\/kfs/);
    assert.doesNotMatch(html, /<iframe|libv86|machine\/disk/);
  }
});

test('packaged KFS disk and kernel match their boot manifest', () => {
  const root = path.join('public', 'demos', 'kfs');
  const boot = JSON.parse(fs.readFileSync(path.join(root, 'machine/boot.json'), 'utf8'));
  for (const name of ['kernel', 'disk']) {
    const data = gunzipSync(fs.readFileSync(path.join(root, 'machine', name + '.gz')));
    assert.equal(data.byteLength, boot[name].size);
    assert.equal(createHash('sha256').update(data).digest('hex'), boot[name].sha256);
  }
  for (const file of ['libv86.js', 'v86.wasm.gz', 'v86-fallback.wasm.gz']) {
    assert.ok(fs.statSync(path.join(root, 'vendor', file)).size > 0);
  }
});

test('unknown projects resolve to 404 in both locales', async () => {
  await assert.rejects(frenchMetadata({ params: Promise.resolve({ slug: 'missing' }) }), isNotFound);
  await assert.rejects(englishMetadata({ params: Promise.resolve({ slug: 'missing' }) }), isNotFound);
  await assert.rejects(ProjectPage({ locale: 'fr', slug: 'missing' }), isNotFound);
  await assert.rejects(ProjectPage({ locale: 'en', slug: 'missing' }), isNotFound);
});

test('unpublished projects are excluded from listing, generation, sitemap, and direct access', async () => {
  const slug = `unpublished-test-${randomUUID()}`;
  const file = path.join(projectsDirectory, 'fr', `${slug}.md`);
  fs.writeFileSync(file, '---\ntitle: Draft\npublished: false\n---\nPrivate draft.\n', { flag: 'wx' });
  try {
    assert.equal(getProjectCaseStudyBySlug('fr', slug), null);
    assert.ok(getProjectCaseStudies('fr').every((project) => project.slug !== slug));
    assert.ok(frenchParams().every((params) => params.slug !== slug));
    assert.ok(sitemap().every((entry) => !entry.url.includes(slug)));
    await assert.rejects(frenchMetadata({ params: Promise.resolve({ slug }) }), isNotFound);
    await assert.rejects(ProjectPage({ locale: 'fr', slug }), isNotFound);
  } finally {
    fs.unlinkSync(file);
  }
});

test('restored project routes are not redirected and their content is packaged', async () => {
  const redirects = nextConfig.redirects ? await nextConfig.redirects() : [];
  assert.ok(redirects.every((redirect) => !redirect.source.includes('/projects')));
  assert.ok(nextConfig.outputFileTracingIncludes?.['/*']?.includes('./content/projects/**/*'));
});

test('sitemap includes project index and case study with bilingual alternates', () => {
  const entries = sitemap();
  for (const prefix of ['', '/en']) {
    assert.ok(entries.some((entry) => entry.url === `https://rstride.fr${prefix}/projects`));
    for (const { slug, updated } of getProjectCaseStudies(prefix ? 'en' : 'fr')) {
      const entry = entries.find((item) => item.url === `https://rstride.fr${prefix}/projects/${slug}`);
      assert.ok(entry);
      assert.equal(entry.alternates?.languages?.fr, `https://rstride.fr/projects/${slug}`);
      assert.equal(entry.alternates?.languages?.en, `https://rstride.fr/en/projects/${slug}`);
      assert.equal(entry.alternates?.languages?.['x-default'], `https://rstride.fr/projects/${slug}`);
      assert.equal(entry.lastModified instanceof Date && entry.lastModified.toISOString().slice(0, 10), updated);
    }
  }
});

test('project metadata uses localized canonical URLs and the project share image', async () => {
  for (const [locale, generate] of [['fr', frenchMetadata], ['en', englishMetadata]] as const) {
    for (const slug of publishedSlugs) {
      const project = getProjectCaseStudyBySlug(locale, slug)!;
      const meta = await generate({ params: Promise.resolve({ slug }) });
      assert.equal(meta.alternates?.canonical, `https://rstride.fr${locale === 'en' ? '/en' : ''}/projects/${slug}`);
      assert.equal(meta.alternates?.languages?.en, `https://rstride.fr/en/projects/${slug}`);
      assert.ok(Array.isArray(meta.openGraph?.images));
      const image = meta.openGraph.images[0];
      assert.ok(typeof image === 'object' && 'url' in image);
      assert.equal(image.url, project.ogImage ?? defaultOgImage(locale));
      assert.equal(meta.title, project.seoTitle);
    }
  }
});

test('project metadata falls back to the available title, summary, and default image', () => {
  const project = getProjectCaseStudyBySlug('en', 'prismasec')!;
  const meta = buildProjectMetadata('en', { ...project, seoTitle: undefined, seoDescription: undefined, ogImage: undefined });
  assert.equal(meta.title, 'PrismaSec | Romain Stride');
  assert.equal(meta.description, project.summary);
  assert.ok(Array.isArray(meta.openGraph?.images));
  assert.deepEqual(meta.openGraph.images[0], {
    url: defaultOgImage('en'), width: 1200, height: 630, alt: `${profile.name} — ${profile.en.role}`,
  });
});
