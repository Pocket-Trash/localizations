import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

test("gets skills from the pt plugin, not committed copies", () => {
  for (const copy of [".agents/skills", ".claude/skills", "skills-lock.json"]) {
    assert.equal(existsSync(copy), false, `${copy} should not be committed`);
  }
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(pkg.devDependencies?.skills, undefined);
});
