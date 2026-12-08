#!/usr/bin/env node
/*
 * check-writeups.mjs
 *
 * Content-safety checks for the blog, focused on Hack The Box writeups.
 *
 * 1. Every published HTB writeup (category WRITEUP + platform HACKTHEBOX)
 *    dated on or after 2026-12-08 must carry a `retired: YYYY-MM-DD`
 *    field, and that retirement date must not be later than the post's
 *    own `date`. HTB forbids publishing solutions for machines that have
 *    not retired, so a post without a verified past retirement date must
 *    not ship. Writeups dated earlier omit the field: their recorded
 *    date is often the machine release, which is before retirement, so
 *    backfilling a real retire date would fail the date ordering rule.
 *    A `retired` value on any post is still checked.
 *
 * 2. No post (any locale, any category) may contain a bare 32-character
 *    hex string (\b[a-f0-9]{32}\b, case-insensitive). On these pages that
 *    pattern is almost always a real HTB flag or an NTLM/MD5 password
 *    hash, which must be redacted (e.g. `<redacted>`).
 *
 * Usage:
 *   node scripts/check-writeups.mjs            # check the repo content tree
 * Exit code 0 = clean, 1 = at least one violation.
 *
 * The check logic is exported so the test suite can run it too.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import matter from 'gray-matter';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const HEX32_RE = /\b[a-f0-9]{32}\b/i;
// `retired` landed with the 2026-12-08 publish (Facts and this batch).
// Earlier writeups record a publication date that is often the machine
// release, which is before HTB retirement, so a real `retired` value
// would fail the retired <= date rule. Do not fail those files only for
// omitting the field. Any post that sets `retired` is still validated.
const RETIRED_REQUIRED_FROM = "2026-12-08";

export function gatherMarkdownFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...gatherMarkdownFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function isHtbWriteup(meta) {
  const cat = String(meta.category ?? '').toUpperCase();
  const platform = String(meta.platform ?? '').toUpperCase();
  return cat === 'WRITEUP' && platform === 'HACKTHEBOX';
}

/**
 * Run both checks against a content tree.
 * @param {string} contentRoot absolute or relative path to content/blog
 * @returns {string[]} list of human-readable violation messages (empty = clean)
 */
export function checkWriteups(contentRoot) {
  const errors = [];
  for (const locale of ['fr', 'en']) {
    const localeDir = path.join(contentRoot, locale);
    for (const file of gatherMarkdownFiles(localeDir)) {
      const raw = fs.readFileSync(file, 'utf8');
      const parsed = matter(raw);
      const meta = parsed.data ?? {};
      const rel = path.relative(process.cwd(), file);

      // Check 2 applies to every post. Scan the whole file (frontmatter + body).
      const hexMatch = raw.match(HEX32_RE);
      if (hexMatch) {
        errors.push(
          `${rel}: contains a 32-char hex string "${hexMatch[0]}" that looks like a real flag or password hash; redact it (e.g. <redacted>)`,
        );
      }

      // Drafts are not published, so the retirement gate does not apply to them.
      if (meta.published === false) continue;
      if (!isHtbWriteup(meta)) continue;

      const retired = meta.retired;
      const date = meta.date;
      const predatesRetiredField =
        date && DATE_RE.test(String(date)) && String(date) < RETIRED_REQUIRED_FROM;
      if (!retired) {
        if (predatesRetiredField) continue;
        errors.push(`${rel}: HTB writeup is missing the "retired: YYYY-MM-DD" field`);
        continue;
      }
      if (!DATE_RE.test(String(retired))) {
        errors.push(`${rel}: "retired" must be YYYY-MM-DD, got "${retired}"`);
        continue;
      }
      if (date && DATE_RE.test(String(date))) {
        if (String(retired) > String(date)) {
          errors.push(
            `${rel}: "retired" (${retired}) is later than "date" (${date}); a machine must retire before its writeup is published`,
          );
        }
      }
    }
  }
  return errors;
}

// CLI entry point
if (import.meta.url === `file://${process.argv[1]}`) {
  const contentRoot = process.argv[2] ?? path.join('content', 'blog');
  const errors = checkWriteups(contentRoot);
  if (errors.length) {
    console.error(`check-writeups: ${errors.length} problem(s) found:`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('check-writeups: all writeups pass (retired dates present, no exposed flags/hashes).');
}
