import fs from "node:fs";
import os from "node:os";
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import matter from "gray-matter";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { BlogList, matchesPost } from "@/components/blog-list";
import { archivePage, pageSize, searchText } from "@/features/blog/archive";
import { archivePosts } from "@/features/blog/archive-data";
import { BlogPage } from "@/features/blog/blog-page";
import { GET as frSearch } from "@/app/(fr)/blog/search.json/route";
import { GET as enSearch } from "@/app/(en)/en/blog/search.json/route";
import {
  BlogPairing,
  getBlogPostBySlug,
  getBlogPosts,
  markdownToHtml,
  normalizeBlogPost,
  normalizeExcerpt,
} from "@/lib/markdown";
import { GET as frFeedGet } from "@/app/feed.xml/route";
import { GET as enFeedGet } from "@/app/(en)/en/feed.xml/route";

test("getBlogPosts returns the published article in both locales", () => {
  const frPosts = getBlogPosts("fr");
  const enPosts = getBlogPosts("en");

  assert.ok(frPosts.length > 0);
  assert.ok(enPosts.length > 0);
  assert.ok(frPosts.some(p => p.slug === "expressway"));
  assert.ok(enPosts.some(p => p.slug === "expressway"));
});

test("getBlogPostBySlug resolves the shared article in both locales", () => {
  const frPost = getBlogPostBySlug("expressway", "fr");
  const enPost = getBlogPostBySlug("expressway", "en");

  assert.ok(frPost);
  assert.ok(enPost);
  assert.equal(frPost?.slug, "expressway");
  assert.equal(enPost?.slug, "expressway");
});

test("post normalization strips Markdown from excerpts and hides drafts", () => {
  assert.equal(
    normalizeExcerpt("A **bold** `excerpt` with [a link](https://example.test)."),
    "A bold excerpt with a link.",
  );
  assert.equal(
    normalizeExcerpt("Keep SCM_RIGHTS and l.wilson_adm in the excerpt."),
    "Keep SCM_RIGHTS and l.wilson_adm in the excerpt.",
  );

  assert.equal(
    normalizeBlogPost("draft", "## Draft", {
      id: "DRAFT-001",
      title: "Draft",
      excerpt: "This draft must remain private.",
      date: "2026-01-01",
      tags: ["DRAFT"],
      icon: "FileText",
      author: "0x7CC",
      published: false,
    }),
    null,
  );
});

test("published posts follow the shared content contract", () => {
  for (const locale of ["fr", "en"] as const) {
    const directory = path.join(process.cwd(), "content", "blog", locale);
    const files = fs.readdirSync(directory, { recursive: true })
      .filter((entry): entry is string => typeof entry === "string" && entry.endsWith(".md"));

    for (const relativeFile of files) {
      const fullPath = path.join(directory, relativeFile);
      const parsed = matter(fs.readFileSync(fullPath, "utf8"));
      const metadata = parsed.data as Record<string, unknown>;

      if (metadata.published === false) continue;

      for (const field of ["id", "title", "excerpt", "date", "tags", "category", "icon", "author"]) {
        assert.ok(metadata[field], `${fullPath} is missing ${field}`);
      }

      if (metadata.category === "WRITEUP") {
        assert.ok(metadata.difficulty, `${fullPath} is missing difficulty`);
      }

      assert.match(String(metadata.date), /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(Number.isFinite(Date.parse(String(metadata.date))), `${fullPath} has an invalid date`);
      assert.ok(Array.isArray(metadata.tags) && metadata.tags.length > 0, `${fullPath} needs tags`);
      assert.ok(String(metadata.excerpt).length >= 80, `${fullPath} needs a descriptive excerpt`);
      assert.notEqual(metadata.excerpt, "Offensive security write-up.");
      assert.equal(normalizeExcerpt(String(metadata.excerpt)), String(metadata.excerpt));

      let isFencedCode = false;
      for (const line of parsed.content.split("\n")) {
        if (/^\s*(```|~~~)/.test(line)) isFencedCode = !isFencedCode;
        if (!isFencedCode) assert.doesNotMatch(line, /^# /, `${fullPath} must not contain a body H1`);
      }
    }
  }
});

test("published blog slugs are paired by filename in french and english", () => {
  assert.deepEqual(BlogPairing.unpairedPublishedSlugs(), []);
});

class PairingFixture {
  static write(root: string, locale: "fr" | "en", slug: string, published = true) {
    const dir = path.join(root, locale, "notes");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, `${slug}.md`),
      `---
title: ${slug}
excerpt: "Pairing fixture."
date: "2026-01-02"
tags: ["TEST"]
icon: "FileText"
author: "0x7CC"
published: ${published}
---

Body
`,
    );
  }
}

test("BlogPairing reports a published slug that exists in only one language", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-pairing-"));
  PairingFixture.write(root, "fr", "french-only");
  PairingFixture.write(root, "en", "english-only");
  PairingFixture.write(root, "fr", "drafted");
  PairingFixture.write(root, "en", "drafted", false);
  PairingFixture.write(root, "fr", "paired");
  PairingFixture.write(root, "en", "paired");

  try {
    assert.deepEqual(BlogPairing.unpairedPublishedSlugs(root), [
      "en/english-only.md",
      "fr/drafted.md",
      "fr/french-only.md",
    ]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("featured authority articles exist in both locales", () => {
  const expected = ["autorisation-api-multitenant", "preparer-saas-pentest", "rapport-remediation-retest"];
  for (const locale of ["fr", "en"] as const) {
    const featured = getBlogPosts(locale).filter((post) => post.featured).map((post) => post.slug).sort();
    assert.deepEqual(featured, expected);
  }
});

test("the archive search and filter controls expose accessible state", () => {
  const markup = renderToStaticMarkup(createElement(BlogList, {
    posts: getBlogPosts("fr"),
    locale: "fr",
  }));

  assert.match(markup, /<label[^>]*for="blog-search-fr"/);
  assert.match(markup, /id="blog-search-fr"/);
  assert.match(markup, /type="button"/);
  assert.match(markup, /aria-pressed="false"/);
});

test("markdownToHtml renders fenced code blocks", async () => {
  const html = await markdownToHtml("```js\nconst answer = 42;\n```");

  assert.match(html, /<pre/);
  assert.match(html, /answer/);
});

test("RSS feeds return valid response with correct language and links", async () => {
  const frResponse = await frFeedGet();
  const frXml = await frResponse.text();
  assert.match(frXml, /<language>fr<\/language>/);
  assert.match(frXml, /https:\/\/rstride\.fr\/blog\/expressway/);
  assert.doesNotMatch(frXml, /\*\*/);

  const enResponse = await enFeedGet();
  const enXml = await enResponse.text();
  assert.match(enXml, /<language>en<\/language>/);
  assert.match(enXml, /https:\/\/rstride\.fr\/en\/blog\/expressway/);
  assert.doesNotMatch(enXml, /Offensive security write-up\./);
});

test("table regions and section links preserve Markdown semantics", async () => {
  const { sectionHeadings } = await import("@/lib/markdown");
  const html = await markdownToHtml("## A **small** table\n\n| Key | Value |\n| --- | --- |\n| a | b |", "en");
  assert.match(html, /role="region" tabindex="0" aria-label="Table 1"/);
  assert.match(html, /<th>Key<\/th>/);
  assert.deepEqual(sectionHeadings(html), [{ id: "a-small-table", title: "A small table" }]);
});

test("archive filters combine type, topic and metadata search", () => {
  for (const locale of ["fr", "en"] as const) {
    const posts = getBlogPosts(locale);
    const guides = posts.filter(post => matchesPost(post, "GUIDE", "", ""));
    assert.ok(guides.length);
    const guide = guides[0];
    assert.ok(matchesPost(guide, "GUIDE", guide.tags[0], guide.id.toLowerCase()));
    assert.ok(!matchesPost(guide, "RESEARCH", "", ""));
    assert.ok(!matchesPost(guide, "", "missing-topic", ""));
  }
});

test("archive search accepts unaccented French and still applies the category", () => {
  const post = { ...getBlogPosts("fr")[0], title: "Sécurité applicative", category: "GUIDE" };
  assert.ok(matchesPost(post, "GUIDE", "", "  SECURITE applicative "));
  assert.ok(!matchesPost(post, "RESEARCH", "", "securite applicative"));
});

test("every published post has exactly one archive link before hydration", () => {
  for (const locale of ["fr", "en"] as const) {
    const markup = renderToStaticMarkup(createElement(BlogPage, { locale }));
    const prefix = locale === "en" ? "/en" : "";
    const links = [...markup.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
    assert.ok(links.includes(prefix + "/feed.xml"));
    const articleLinks = links.filter(path => path.startsWith(prefix + "/blog/"));
    const posts = getBlogPosts(locale);
    assert.deepEqual(articleLinks.sort(), posts.map(post => prefix + "/blog/" + post.slug).sort());
    assert.equal((markup.match(/data-on-page="true"/g) ?? []).length, pageSize);
    assert.equal((markup.match(/class="archive-feature /g) ?? []).length, 3);
  }
});

test("featured articles stay out of subsequent pages and reappear in filtered results", () => {
  const posts = archivePosts("en");
  const first = archivePage(posts, false, null);
  const last = archivePage(posts, false, String(first.pages));
  assert.equal(first.page, 1);
  assert.ok(first.pages > 1);
  assert.equal(last.page, first.pages);
  assert.deepEqual(last.articles, posts.filter(post => !post.featured));
  assert.deepEqual(last.featured, first.featured);
  assert.ok(last.articles.length > (last.page - 1) * pageSize);
  assert.ok(last.articles.length <= last.page * pageSize);
  for (const invalid of ["0", "-1", "1.5", "NaN", String(first.pages + 1)]) {
    assert.equal(archivePage(posts, false, invalid).page, 1);
  }
  const results = archivePage(first.featured, true, "2");
  assert.deepEqual(results, { featured: [], articles: first.featured, page: 1, pages: 1 });
});

test("the separate search indexes cover only published posts in the requested language", async () => {
  for (const [locale, get] of [["fr", frSearch], ["en", enSearch]] as const) {
    const response = get();
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
    const index = await response.json() as Record<string, string>;
    const posts = archivePosts(locale);
    assert.ok(posts.every(post => !("content" in post)));
    assert.deepEqual(Object.keys(index).sort(), posts.map(post => post.slug).sort());
    for (const post of getBlogPosts(locale)) {
      assert.ok(index[post.slug] && index[post.slug] === searchText(post.content ?? ""), post.slug);
    }
    const post = posts[0];
    const phrase = "Résumé du chapitre neuf";
    assert.ok(!matchesPost(post, "", "", phrase));
    assert.ok(matchesPost(post, "", "", "resume du chapitre neuf", searchText(phrase)));
    assert.ok(!matchesPost(post, "", "missing-topic", phrase, searchText(phrase)));
  }
});
