import fs from "node:fs";
import os from "node:os";
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import { checkWriteups } from "../scripts/check-writeups.mjs";

test("published writeups pass retirement and flag checks", () => {
  const contentRoot = path.join(process.cwd(), "content", "blog");
  assert.deepEqual(checkWriteups(contentRoot), []);
});

function writeHtb(root: string, name: string, fields: string) {
  const dir = path.join(root, "en");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, `${name}.md`),
    `---
title: ${name}
excerpt: "Ordering fixture."
category: "WRITEUP"
platform: "HACKTHEBOX"
${fields}
---

Body
`,
  );
}

function errorsFor(root: string, name: string) {
  return checkWriteups(root).filter((message) => message.includes(`${name}.md`));
}

test("writeup date is the HTB release date and retired is on or after it", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "writeup-dates-"));
  try {
    writeHtb(root, "retired-before-release", `date: "2026-06-01"\nretired: "2026-05-01"\n`);
    writeHtb(root, "retired-on-release", `date: "2026-06-23"\nretired: "2026-06-23"\nupdated: "2026-12-12"\n`);
    writeHtb(root, "retired-after-release", `date: "2026-07-18"\nretired: "2026-12-05"\nupdated: "2026-12-08"\n`);
    writeHtb(root, "updated-before-retired", `date: "2026-01-01"\nretired: "2026-06-01"\nupdated: "2026-05-01"\n`);
    writeHtb(root, "updated-before-both", `date: "2026-06-01"\nretired: "2026-07-01"\nupdated: "2026-05-01"\n`);
    writeHtb(root, "updated-before-release", `date: "2026-03-01"\nupdated: "2026-02-01"\n`);
    writeHtb(root, "legacy-without-retired", `date: "2026-01-10"\nupdated: "2026-10-15"\n`);
    writeHtb(root, "release-requires-retired", `date: "2026-12-08"\nupdated: "2026-12-08"\n`);
    writeHtb(
      root,
      "draft-skips-ordering",
      `date: "2026-06-01"\nretired: "2026-01-01"\nupdated: "2025-01-01"\npublished: false\n`,
    );

    assert.deepEqual(errorsFor(root, "retired-before-release"), [
      expectPath(root, "retired-before-release", '"retired" (2026-05-01) is earlier than "date" (2026-06-01); retirement cannot precede the HTB release date'),
    ]);
    assert.deepEqual(errorsFor(root, "retired-on-release"), []);
    assert.deepEqual(errorsFor(root, "retired-after-release"), []);
    assert.deepEqual(errorsFor(root, "updated-before-retired"), [
      expectPath(root, "updated-before-retired", '"updated" (2026-05-01) is earlier than "retired" (2026-06-01)'),
    ]);
    assert.deepEqual(errorsFor(root, "updated-before-both"), [
      expectPath(root, "updated-before-both", '"updated" (2026-05-01) is earlier than "retired" (2026-07-01)'),
      expectPath(root, "updated-before-both", '"updated" (2026-05-01) is earlier than "date" (2026-06-01)'),
    ]);
    assert.deepEqual(errorsFor(root, "updated-before-release"), [
      expectPath(root, "updated-before-release", '"updated" (2026-02-01) is earlier than "date" (2026-03-01)'),
    ]);
    assert.deepEqual(errorsFor(root, "legacy-without-retired"), []);
    assert.deepEqual(errorsFor(root, "release-requires-retired"), [
      expectPath(root, "release-requires-retired", 'HTB writeup is missing the "retired: YYYY-MM-DD" field'),
    ]);
    assert.deepEqual(errorsFor(root, "draft-skips-ordering"), []);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

function expectPath(root: string, name: string, detail: string) {
  const rel = path.relative(process.cwd(), path.join(root, "en", `${name}.md`));
  return `${rel}: ${detail}`;
}
