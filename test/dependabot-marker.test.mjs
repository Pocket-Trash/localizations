import assert from "node:assert/strict";
import test from "node:test";

import {
  checkDependabotMarker,
  StaleMarkerError,
} from "../scripts/dependabot-marker.mjs";

const marker = ".changeset/dependabot-7.md";

/**
 * Builds a Dependabot PR whose root manifest moves vitest to `headVersion`.
 * @param headVersion - The PR's `vitest` declaration.
 * @param overrides - Fields to replace.
 * @returns Arguments for the marker check.
 */
function pull(headVersion, overrides = {}) {
  const manifest = (version) => ({
    name: "fixture",
    devDependencies: { vitest: version },
  });
  return {
    number: 7,
    author: "dependabot[bot]",
    files: [
      { filename: "package.json", status: "modified" },
      { filename: "pnpm-lock.yaml", status: "modified" },
      { filename: marker, status: "added" },
    ],
    releases: [marker],
    readManifests: async () =>
      [manifest("^4.1.0"), manifest(headVersion)].map((m) => JSON.stringify(m)),
    ...overrides,
  };
}

test("accepts a marker that still matches a minor update", async () => {
  await checkDependabotMarker(pull("^4.2.0"));
});

test("rejects a stale marker after a major update", async () => {
  await assert.rejects(
    checkDependabotMarker(pull("^5.0.0")),
    /dependabot-7\.md needs human review: Major/,
  );
});

test("rejects a marker when only the lockfile changes", async () => {
  await assert.rejects(
    checkDependabotMarker(
      pull("^4.2.0", {
        files: [
          { filename: "pnpm-lock.yaml", status: "modified" },
          { filename: marker, status: "added" },
        ],
      }),
    ),
    /no longer matches a patch or minor dependency update/,
  );
});

test("rejects a marker when the manifest is removed", async () => {
  await assert.rejects(
    checkDependabotMarker(
      pull("^4.2.0", {
        files: [{ filename: "package.json", status: "removed" }],
      }),
    ),
    /package\.json was removed/,
  );
});

test("a failed manifest read is not a stale marker", async () => {
  await assert.rejects(
    checkDependabotMarker(
      pull("^4.2.0", {
        readManifests: async () => {
          throw new Error("GitHub API failed: 502");
        },
      }),
    ),
    (error) =>
      !(error instanceof StaleMarkerError) && /502/.test(error.message),
  );
});

test("a reviewed Changeset beside the marker skips re-qualification", async () => {
  await checkDependabotMarker(
    pull("^5.0.0", { releases: [marker, ".changeset/vitest-5.md"] }),
  );
});

test("ignores PRs that Dependabot did not open", async () => {
  await checkDependabotMarker(pull("^5.0.0", { author: "someone" }));
});
