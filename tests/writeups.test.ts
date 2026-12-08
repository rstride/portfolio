import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import { checkWriteups } from "../scripts/check-writeups.mjs";

test("published writeups pass retirement and flag checks", () => {
  const contentRoot = path.join(process.cwd(), "content", "blog");
  assert.deepEqual(checkWriteups(contentRoot), []);
});
