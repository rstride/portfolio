import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata as frPrivacyMetadata } from "@/app/(fr)/privacy/page";
import { generateMetadata as frArticleMetadata } from "@/app/(fr)/blog/[slug]/page";
import { generateMetadata as enArticleMetadata } from "@/app/(en)/en/blog/[slug]/page";
import { BlogAlternates } from "@/lib/blog-alternates";
import { BlogContent, getBlogPostBySlug, getBlogPosts, type BlogPostMeta } from "@/lib/markdown";
import { absoluteUrl, alternatesFor, buildArticleMetadata, defaultOgImage, getPostSeo, localizedPath, sitemapLanguagesFor } from "@/lib/seo";

test("sitemap excludes low-value privacy pages", () => {
  const urls = sitemap().map((entry) => entry.url);

  assert.ok(!urls.includes("https://rstride.fr/privacy"));
  assert.ok(!urls.includes("https://rstride.fr/en/privacy"));
});

test("sitemap entries include bilingual hreflang alternates", () => {
  const entries = sitemap();
  const frProjects = entries.find((entry) => entry.url === "https://rstride.fr/projects");
  const enProjects = entries.find((entry) => entry.url === "https://rstride.fr/en/projects");
  const frPost = entries.find((entry) => entry.url === "https://rstride.fr/blog/expressway");

  assert.equal(frProjects?.alternates?.languages?.fr, "https://rstride.fr/projects");
  assert.equal(frProjects?.alternates?.languages?.en, "https://rstride.fr/en/projects");
  assert.equal(frProjects?.alternates?.languages?.["x-default"], "https://rstride.fr/projects");
  assert.equal(enProjects?.alternates?.languages?.fr, "https://rstride.fr/projects");
  assert.equal(enProjects?.alternates?.languages?.en, "https://rstride.fr/en/projects");
  assert.equal(frPost?.alternates?.languages?.en, "https://rstride.fr/en/blog/expressway");
});

test("robots exposes canonical host and sitemap while blocking API routes", () => {
  const config = robots();

  assert.equal(config.host, "https://rstride.fr");
  assert.equal(config.sitemap, "https://rstride.fr/sitemap.xml");
  assert.deepEqual(config.rules, {
    userAgent: "*",
    allow: "/",
    disallow: ["/api/"],
  });
});

test("privacy metadata is noindex follow", () => {
  assert.deepEqual(frPrivacyMetadata.robots, {
    index: false,
    follow: true,
  });
});

function writeFixture(root: string, locale: "fr" | "en", slug: string, published?: boolean) {
  const dir = path.join(root, locale, "notes");
  fs.mkdirSync(dir, { recursive: true });
  const flag = published === undefined ? "" : `published: ${published}\n`;
  fs.writeFileSync(
    path.join(dir, `${slug}.md`),
    `---
title: ${slug}
excerpt: "Fixture excerpt for hreflang alternate coverage in unit tests."
date: "2026-01-02"
tags: ["TEST"]
icon: "FileText"
author: "0x7CC"
${flag}---

Body
`,
  );
}

function fixturePost(slug: string): BlogPostMeta {
  return {
    id: "FIXTURE",
    title: slug,
    excerpt: "Fixture excerpt for hreflang alternate coverage in unit tests.",
    date: "2026-01-02",
    tags: ["TEST"],
    icon: "FileText",
    author: "0x7CC",
    slug,
  };
}

test("blog hreflang alternates follow published translations", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-hreflang-"));
  writeFixture(root, "fr", "bilingual");
  writeFixture(root, "en", "bilingual");
  writeFixture(root, "fr", "french-only");
  writeFixture(root, "en", "english-only");
  writeFixture(root, "fr", "drafted");
  writeFixture(root, "en", "drafted", false);

  const index = BlogAlternates.publishedSlugIndex((locale) => getBlogPosts(locale, root));

  try {
    assert.deepEqual(index.fr.toSorted(), ["bilingual", "drafted", "french-only"]);
    assert.deepEqual(index.en.toSorted(), ["bilingual", "english-only"]);

    BlogContent.using(root, () => {
      for (const locale of ["fr", "en"] as const) {
        const alternates = alternatesFor(`/blog/bilingual`, locale);
        assert.equal(alternates.canonical, absoluteUrl(locale, "/blog/bilingual"));
        assert.equal(alternates.languages?.fr, "https://rstride.fr/blog/bilingual");
        assert.equal(alternates.languages?.en, "https://rstride.fr/en/blog/bilingual");
        assert.equal(alternates.languages?.["x-default"], "https://rstride.fr/blog/bilingual");
        assert.equal(sitemapLanguagesFor("/blog/bilingual").en, "https://rstride.fr/en/blog/bilingual");
        assert.equal(sitemapLanguagesFor("/blog/bilingual").fr, "https://rstride.fr/blog/bilingual");
        assert.equal(sitemapLanguagesFor("/blog/bilingual")["x-default"], "https://rstride.fr/blog/bilingual");
      }

      const frenchOnly = alternatesFor("/blog/french-only", "fr");
      assert.equal(frenchOnly.languages?.fr, "https://rstride.fr/blog/french-only");
      assert.equal(frenchOnly.languages?.en, undefined);
      assert.equal(frenchOnly.languages?.["x-default"], "https://rstride.fr/blog/french-only");
      assert.equal(sitemapLanguagesFor("/blog/french-only").en, undefined);
      assert.equal(sitemapLanguagesFor("/blog/french-only").fr, "https://rstride.fr/blog/french-only");

      const englishOnly = buildArticleMetadata({
        locale: "en",
        post: fixturePost("english-only"),
      });
      assert.equal(englishOnly.alternates?.languages?.en, "https://rstride.fr/en/blog/english-only");
      assert.equal(englishOnly.alternates?.languages?.fr, undefined);
      assert.equal(englishOnly.alternates?.languages?.["x-default"], "https://rstride.fr/en/blog/english-only");
      assert.equal(englishOnly.openGraph?.alternateLocale, undefined);
      assert.equal(sitemapLanguagesFor("/blog/english-only").fr, undefined);

      const drafted = buildArticleMetadata({
        locale: "fr",
        post: fixturePost("drafted"),
      });
      assert.equal(drafted.alternates?.languages?.fr, "https://rstride.fr/blog/drafted");
      assert.equal(drafted.alternates?.languages?.en, undefined);
      assert.equal(drafted.alternates?.languages?.["x-default"], "https://rstride.fr/blog/drafted");
      assert.equal(drafted.openGraph?.alternateLocale, undefined);
      assert.equal(sitemapLanguagesFor("/blog/drafted").en, undefined);

      const bilingualMeta = buildArticleMetadata({
        locale: "fr",
        post: fixturePost("bilingual"),
      });
      assert.deepEqual(bilingualMeta.openGraph?.alternateLocale, ["en_US"]);

      const projects = alternatesFor("/projects", "en");
      assert.equal(projects.languages?.fr, "https://rstride.fr/projects");
      assert.equal(projects.languages?.en, "https://rstride.fr/en/projects");
      assert.equal(projects.languages?.["x-default"], "https://rstride.fr/projects");
    });

    assert.equal(BlogAlternates.languageSwitchPath("/blog/bilingual", index), "/en/blog/bilingual");
    assert.equal(BlogAlternates.languageSwitchPath("/en/blog/bilingual", index), "/blog/bilingual");
    assert.equal(BlogAlternates.languageSwitchPath("/blog/french-only", index), "/en/blog");
    assert.equal(BlogAlternates.languageSwitchPath("/en/blog/english-only", index), "/blog");
    assert.equal(BlogAlternates.languageSwitchPath("/blog/drafted", index), "/en/blog");
    assert.equal(BlogAlternates.languageSwitchPath("/projects", index), "/en/projects");
    assert.equal(BlogAlternates.languageSwitchPath("/en/projects", index), "/projects");
    assert.equal(BlogAlternates.languageSwitchPath("/", index), "/en");
    assert.equal(BlogAlternates.languageSwitchPath("/en", index), "/");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

class OneLanguagePost {
  static async omitsMissingAlternate(present: "fr" | "en") {
    const missing = present === "fr" ? "en" : "fr";
    const slug = `${present}-only`;
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-one-language-"));
    writeFixture(root, present, slug);

    try {
      assert.equal(getBlogPostBySlug(slug, present, root)?.slug, slug);
      assert.equal(getBlogPostBySlug(slug, missing, root), null);

      await BlogContent.using(root, async () => {
        const generate = present === "fr" ? frArticleMetadata : enArticleMetadata;
        const meta = await generate({ params: Promise.resolve({ slug }) });
        const selfUrl = absoluteUrl(present, `/blog/${slug}`);
        const missingUrl = absoluteUrl(missing, `/blog/${slug}`);
        const pageLanguages = Object.values(meta.alternates?.languages ?? {});

        assert.equal(meta.alternates?.canonical, selfUrl);
        assert.equal(meta.alternates?.languages?.[present], selfUrl);
        assert.equal(meta.alternates?.languages?.[missing], undefined);
        assert.equal(meta.alternates?.languages?.["x-default"], selfUrl);
        assert.equal(pageLanguages.includes(missingUrl), false);

        const entries = sitemap();
        const entry = entries.find((item) => item.url === selfUrl);
        const sitemapLanguages = Object.values(entry?.alternates?.languages ?? {});
        assert.equal(entry?.alternates?.languages?.[present], selfUrl);
        assert.equal(entry?.alternates?.languages?.[missing], undefined);
        assert.equal(entry?.alternates?.languages?.["x-default"], selfUrl);
        assert.equal(sitemapLanguages.includes(missingUrl), false);
        assert.equal(entries.some((item) => item.url === missingUrl), false);
      });
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
}

test("french-only post metadata and sitemap omit the english hreflang", async () => {
  await OneLanguagePost.omitsMissingAlternate("fr");
});

test("english-only post metadata and sitemap omit the french hreflang", async () => {
  await OneLanguagePost.omitsMissingAlternate("en");
});

class PostFileReads {
  static markdownFiles(root: string): string[] {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".md")) files.push(full);
      }
    };
    walk(root);
    return files;
  }

  static writeMany(root: string, count: number) {
    for (let index = 0; index < count; index += 1) {
      writeFixture(root, "fr", `post-${index}`);
      writeFixture(root, "en", `post-${index}`);
    }
  }

  static assertOnce(root: string, reads: Map<string, number>) {
    const files = this.markdownFiles(root);
    assert.ok(files.length > 1);
    for (const file of files) {
      assert.equal(reads.get(file), 1, file);
    }
  }
}

test("sitemap reads each post file once", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-sitemap-reads-"));
  const count = 40;
  PostFileReads.writeMany(root, count);
  writeFixture(root, "fr", "french-only");

  try {
    const { reads } = BlogContent.using(root, () => BlogContent.countingReads(() => {
      const entries = sitemap();
      const bilingual = entries.find((entry) => entry.url === "https://rstride.fr/blog/post-0");
      const frenchOnly = entries.find((entry) => entry.url === "https://rstride.fr/blog/french-only");

      assert.equal(bilingual?.alternates?.languages?.fr, "https://rstride.fr/blog/post-0");
      assert.equal(bilingual?.alternates?.languages?.en, "https://rstride.fr/en/blog/post-0");
      assert.equal(bilingual?.alternates?.languages?.["x-default"], "https://rstride.fr/blog/post-0");
      assert.equal(frenchOnly?.alternates?.languages?.en, undefined);
      assert.equal(frenchOnly?.alternates?.languages?.fr, "https://rstride.fr/blog/french-only");
      assert.equal(entries.some((entry) => entry.url === "https://rstride.fr/en/blog/french-only"), false);
      assert.equal(entries.filter((entry) => entry.url.includes("/blog/post-")).length, count * 2);
    }));
    PostFileReads.assertOnce(root, reads);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("article metadata drops hreflang after a translation is unpublished", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-stale-hreflang-"));
  const slug = "probe";
  const englishUrl = "https://rstride.fr/en/blog/probe";
  writeFixture(root, "fr", slug);
  writeFixture(root, "en", slug);

  try {
    BlogContent.using(root, () => {
      const published = buildArticleMetadata({
        locale: "fr",
        post: fixturePost(slug),
      });
      assert.equal(published.alternates?.languages?.en, englishUrl);

      writeFixture(root, "en", slug, false);

      const unpublished = buildArticleMetadata({
        locale: "fr",
        post: fixturePost(slug),
      });
      const languages = Object.values(unpublished.alternates?.languages ?? {});
      assert.equal(unpublished.alternates?.languages?.fr, "https://rstride.fr/blog/probe");
      assert.equal(unpublished.alternates?.languages?.en, undefined);
      assert.equal(unpublished.alternates?.languages?.["x-default"], "https://rstride.fr/blog/probe");
      assert.equal(languages.includes(englishUrl), false);
    });
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("article metadata reads each post file once per content folder", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-metadata-reads-"));
  const count = 40;
  PostFileReads.writeMany(root, count);

  try {
    const { reads } = BlogContent.using(root, () => BlogContent.countingReads(() => {
      for (let index = 0; index < count; index += 1) {
        const meta = buildArticleMetadata({
          locale: index % 2 === 0 ? "fr" : "en",
          post: fixturePost(`post-${index}`),
        });
        assert.equal(meta.alternates?.languages?.fr, `https://rstride.fr/blog/post-${index}`);
        assert.equal(meta.alternates?.languages?.en, `https://rstride.fr/en/blog/post-${index}`);
      }
    }));
    PostFileReads.assertOnce(root, reads);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("published blog pages only alternate to translations that exist", async () => {
  const index = BlogAlternates.publishedSlugIndex(getBlogPosts);

  for (const locale of ["fr", "en"] as const) {
    for (const post of getBlogPosts(locale)) {
      const alternates = alternatesFor(`/blog/${post.slug}`, locale);
      assert.equal(alternates.canonical, absoluteUrl(locale, `/blog/${post.slug}`));
      assert.equal(alternates.languages?.[locale], absoluteUrl(locale, `/blog/${post.slug}`));
      assert.equal(Boolean(alternates.languages?.fr), index.fr.includes(post.slug));
      assert.equal(Boolean(alternates.languages?.en), index.en.includes(post.slug));
      const fallback = index.fr.includes(post.slug) ? "fr" : "en";
      assert.equal(alternates.languages?.["x-default"], absoluteUrl(fallback, `/blog/${post.slug}`));
      const target = locale === "en" ? "fr" : "en";
      assert.equal(
        BlogAlternates.languageSwitchPath(locale === "en" ? `/en/blog/${post.slug}` : `/blog/${post.slug}`, index),
        index[target].includes(post.slug) ? localizedPath(target, `/blog/${post.slug}`) : localizedPath(target, "/blog"),
      );
    }
  }

  const entries = sitemap();
  for (const entry of entries) {
    const match = /^https:\/\/rstride\.fr(?:\/en)?\/blog\/([a-z0-9-]+)$/.exec(entry.url);
    if (!match) continue;
    const slug = match[1];
    assert.equal(Boolean(entry.alternates?.languages?.fr), index.fr.includes(slug));
    assert.equal(Boolean(entry.alternates?.languages?.en), index.en.includes(slug));
  }

  const frExpressway = await frArticleMetadata({ params: Promise.resolve({ slug: "expressway" }) });
  const enExpressway = await enArticleMetadata({ params: Promise.resolve({ slug: "expressway" }) });
  assert.equal(frExpressway.alternates?.languages?.fr, "https://rstride.fr/blog/expressway");
  assert.equal(frExpressway.alternates?.languages?.en, "https://rstride.fr/en/blog/expressway");
  assert.equal(frExpressway.alternates?.languages?.["x-default"], "https://rstride.fr/blog/expressway");
  assert.deepEqual(frExpressway.openGraph?.alternateLocale, ["en_US"]);
  assert.equal(enExpressway.alternates?.canonical, "https://rstride.fr/en/blog/expressway");
  assert.equal(enExpressway.alternates?.languages?.fr, "https://rstride.fr/blog/expressway");
  assert.deepEqual(enExpressway.openGraph?.alternateLocale, ["fr_FR"]);
});

test("blog SEO falls back to title excerpt and default OG image", () => {
  const post = getBlogPosts("en").find(p => p.slug === "expressway")!;
  const seo = getPostSeo(post, "en");

  assert.equal(seo.title, post.title);
  assert.equal(seo.description, post.excerpt);
  assert.equal(seo.image, defaultOgImage("en"));
  assert.equal(absoluteUrl("en", `/blog/${post.slug}`), "https://rstride.fr/en/blog/expressway");
  assert.equal(defaultOgImage("fr"), "https://rstride.fr/og-default.png");
  assert.equal(defaultOgImage("en"), "https://rstride.fr/en/og-default.png");
});
