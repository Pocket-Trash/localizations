import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { checkChangesets } from "../scripts/check-pr-changesets.mjs";

test("fails when there is no changeset", () => {
  assert.deepEqual(
    checkChangesets([{ filename: "src/index.ts", content: "" }]),
    {
      bump: null,
      hasRelease: false,
    },
  );
});

test("fails for empty changesets", () => {
  assert.deepEqual(
    checkChangesets([
      { filename: ".changeset/empty.md", content: "---\n---\nNo release." },
    ]),
    {
      bump: null,
      hasRelease: false,
    },
  );
});

test("passes for patch and minor changesets", () => {
  assert.deepEqual(
    checkChangesets([
      {
        filename: ".changeset/fix.md",
        content: '---\n"@pocket-trash/localizations": patch\n---\nFix copy.',
      },
      {
        filename: ".changeset/add.md",
        content: '---\n"@pocket-trash/localizations": minor\n---\nAdd copy.',
      },
    ]),
    {
      bump: "minor",
      hasRelease: true,
    },
  );
});

test("detects major changesets", () => {
  assert.deepEqual(
    checkChangesets([
      {
        filename: ".changeset/break.md",
        content: '---\n"@pocket-trash/localizations": major\n---\nBreak API.',
      },
    ]),
    {
      bump: "major",
      hasRelease: true,
    },
  );
});

/**
 * Runs the real check command against a fake GitHub API for a Dependabot PR
 * whose only Changeset is the generated marker.
 * @param headVersion - The PR head's `vitest` declaration.
 * @returns Command result.
 */
function runDependabotCheck(headVersion) {
  const manifest = (version) =>
    JSON.stringify({
      name: "@pocket-trash/localizations",
      devDependencies: { vitest: version },
    });
  const routes = {
    "/pulls/7": {
      number: 7,
      user: { login: "dependabot[bot]" },
      base: { sha: "b".repeat(40) },
      head: { sha: "h".repeat(40) },
    },
    "/pulls/7/files?per_page=100&page=1": [
      { filename: "package.json", status: "modified" },
      {
        filename: ".changeset/dependabot-7.md",
        status: "added",
        contents_url: "https://api.github.com/raw/marker",
      },
    ],
    "/pulls/7/files?per_page=100&page=2": [],
    [`/compare/${"b".repeat(40)}...${"h".repeat(40)}`]: {
      merge_base_commit: { sha: "m".repeat(40) },
    },
    "/raw/marker": `---\n"${"@pocket-trash/localizations"}": patch\n---\n\nRefresh compatible dependencies.\n`,
    [`/contents/package.json?ref=${"m".repeat(40)}`]: manifest("^4.1.0"),
    [`/contents/package.json?ref=${"h".repeat(40)}`]: manifest(headVersion),
  };
  const bootstrap = `const routes=${JSON.stringify(routes)};globalThis.fetch=async(url)=>{const key=Object.keys(routes).find((path)=>String(url).endsWith(path));if(!key)return new Response("missing",{status:404});const body=routes[key];return typeof body==="string"?new Response(body):Response.json(body);};`;
  return spawnSync(
    process.execPath,
    [
      "--import",
      `data:text/javascript,${encodeURIComponent(bootstrap)}`,
      fileURLToPath(
        new URL("../scripts/check-pr-changesets.mjs", import.meta.url),
      ),
    ],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        GITHUB_OUTPUT: "",
        GITHUB_REPOSITORY: "Pocket-Trash/fixture",
        GITHUB_TOKEN: "fixture-token",
        PR_NUMBER: "7",
      },
    },
  );
}

test("check command accepts a marker that still matches a minor update", () => {
  const result = runDependabotCheck("^4.2.0");
  assert.equal(result.status, 0, result.stderr);
});

test("check command rejects a stale marker after a major update", () => {
  const result = runDependabotCheck("^5.0.0");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /dependabot-7\.md needs human review: Major/);
});
