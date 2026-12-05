import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

test("gets skills from the pt plugin, not committed copies", () => {
  const committed = execFileSync(
    "git",
    ["ls-files", "--", ".agents/skills", ".claude/skills", "skills-lock.json"],
    { encoding: "utf8" },
  );
  assert.equal(committed.trim(), "");
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(pkg.devDependencies?.skills, undefined);
});
