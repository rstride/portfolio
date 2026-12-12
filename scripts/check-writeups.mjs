#!/usr/bin/env node
/*
 * check-writeups.mjs
 *
 * Content-safety checks for the blog, focused on Hack The Box writeups.
 *
 * 1. Every published HTB writeup (category WRITEUP + platform HACKTHEBOX)
 *    uses `date` as the HTB machine release date (YYYY-MM-DD). A writeup
 *    whose release date is on or after 2026-12-08 must carry
 *    `retired: YYYY-MM-DD`. Retirement is on or after release, so the
 *    check fails when `retired < date`. When `updated` is present it must
 *    also be YYYY-MM-DD, and the check fails when `updated < retired` or
 *    `updated < date`. Writeups released before 2026-12-08 may omit
 *    `retired` (that field was not backfilled on the earlier set). A
 *    `retired` value on any post is still checked.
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
// `retired` landed with the 2026-12-08 batch and was not backfilled onto
// earlier writeups. `date` is the HTB release date, which for that earlier
// set is before 2026-12-08, so those files may omit `retired`. Any post
// that sets `retired` is still validated against the release date.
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
      const updated = meta.updated;
      const dateOk = Boolean(date && DATE_RE.test(String(date)));
      const predatesRetiredField = dateOk && String(date) < RETIRED_REQUIRED_FROM;
      const retiredOk = Boolean(retired && DATE_RE.test(String(retired)));

      if (!retired) {
        if (!predatesRetiredField) {
          errors.push(`${rel}: HTB writeup is missing the "retired: YYYY-MM-DD" field`);
        }
      } else if (!retiredOk) {
        errors.push(`${rel}: "retired" must be YYYY-MM-DD, got "${retired}"`);
      } else if (dateOk && String(retired) < String(date)) {
        errors.push(
          `${rel}: "retired" (${retired}) is earlier than "date" (${date}); retirement cannot precede the HTB release date`,
        );
      }

      if (updated) {
        if (!DATE_RE.test(String(updated))) {
          errors.push(`${rel}: "updated" must be YYYY-MM-DD, got "${updated}"`);
        } else {
          if (retiredOk && String(updated) < String(retired)) {
            errors.push(
              `${rel}: "updated" (${updated}) is earlier than "retired" (${retired})`,
            );
          }
          if (dateOk && String(updated) < String(date)) {
            errors.push(
              `${rel}: "updated" (${updated}) is earlier than "date" (${date})`,
            );
          }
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
  console.log('check-writeups: all writeups pass (release, retired, and updated dates ordered; no exposed flags/hashes).');
}
