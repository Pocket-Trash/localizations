import { readFileSync } from "node:fs";
import { getPackageBump } from "./check-pr-changesets.mjs";
import { qualifyManifest } from "./dependabot-marker.mjs";

// Single-package port of the writer pinned at Pocket-Trash/pocket-trash@1234cd47 (ENG-658).
/** Trusted repository identity; fork and cross-repository writes are forbidden. */
const repository = "Pocket-Trash/localizations";
/** Package named by the trusted base checkout's root manifest. */
const packageName = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
).name;

/**
 * Calls GitHub with bounded requests and no redirects or response-body logging.
 * @param path - Repository-relative API path.
 * @param method - HTTP method.
 * @param body - Optional JSON payload.
 * @returns Parsed GitHub response.
 * @rejects When GitHub rejects the request or returns invalid JSON.
 */
async function request(path, method = "GET", body) {
  const response = await fetch(
    `https://api.github.com/repos/${repository}${path}`,
    {
      method,
      redirect: "error",
      signal: AbortSignal.timeout(20_000),
      headers: {
        authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        accept: "application/vnd.github+json",
        "content-type": "application/json",
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    },
  );
  if (!response.ok)
    throw new Error(`GitHub ${method} failed (HTTP ${response.status}).`);
  return response.json();
}

/**
 * Reads a complete paginated GitHub list, refusing truncated results.
 * @param path - API list path without query parameters.
 * @returns The complete list.
 * @rejects When a response is invalid or the list exceeds GitHub's PR limit.
 */
async function list(path) {
  const entries = [];
  for (let page = 1; page <= 30; page += 1) {
    const batch = await request(`${path}?per_page=100&page=${page}`);
    if (!Array.isArray(batch)) throw new Error("Invalid GitHub list response.");
    entries.push(...batch);
    if (batch.length < 100) return entries;
  }
  throw new Error("GitHub list exceeds the qualification limit.");
}

/**
 * Reads a file through GitHub, without checking out or executing the PR head.
 * @param path - Repository file path.
 * @param sha - Exact commit SHA.
 * @returns Decoded UTF-8 text.
 * @rejects When contents are absent or malformed.
 */
async function content(path, sha) {
  const file = await request(
    `/contents/${encodeURIComponent(path)}?ref=${sha}`,
  );
  if (
    file.encoding !== "base64" ||
    typeof file.content !== "string" ||
    file.size > 1_000_000
  )
    throw new Error("Invalid GitHub file content.");
  return Buffer.from(file.content, "base64").toString("utf8");
}

/**
 * Writes only a qualified deterministic marker with an optimistic head lease.
 * @returns Completion or an idempotent no-op.
 * @rejects On identity, diff, version, API or stale-head failures.
 */
async function main() {
  const number = Number(process.env.PR_NUMBER);
  const markerAuthor = process.env.MARKER_AUTHOR;
  if (
    process.env.GITHUB_REPOSITORY !== repository ||
    !process.env.GITHUB_TOKEN ||
    !/^[a-z\d][a-z\d-]*\[bot\]$/u.test(markerAuthor ?? "") ||
    !Number.isSafeInteger(number) ||
    number < 1
  )
    throw new Error("Invalid writer repository or pull request.");
  const minted = process.env.MINTED_APP_SLUG;
  if (minted && `${minted}[bot]` !== markerAuthor)
    throw new Error("Minted App does not match the expected marker author.");
  const pull = await request(`/pulls/${number}`);
  if (pull.user?.login !== "dependabot[bot]" || pull.user?.type !== "Bot")
    throw new Error("Only the actual Dependabot author is eligible.");
  if (
    pull.state !== "open" ||
    pull.base?.ref !== "main" ||
    pull.base?.repo?.full_name !== repository ||
    pull.head?.repo?.full_name !== repository ||
    pull.head.repo.id !== pull.base.repo.id ||
    !Number.isSafeInteger(pull.base.repo.id) ||
    pull.base.repo.id < 1 ||
    pull.head.repo.fork !== false ||
    !/^dependabot\/[\w./-]+$/u.test(pull.head.ref) ||
    pull.head.ref.includes("..") ||
    !/^[a-f\d]{40}$/u.test(pull.head.sha) ||
    !/^[a-f\d]{40}$/u.test(pull.base.sha)
  )
    throw new Error("Fork, repository, base or head is ineligible.");
  const marker = `.changeset/dependabot-${number}.md`;
  const files = await list(`/pulls/${number}/files`);
  let existing;
  let manifestChanged = false;
  let released = false;
  for (const file of files) {
    if (!["added", "modified"].includes(file.status))
      throw new Error("Unexpected file operation.");
    if (/^\.changeset\/[\w-]+\.md$/u.test(file.filename)) {
      const text = await content(file.filename, pull.head.sha);
      if (file.filename === marker) existing = text;
      // Same predicate as the required changeset check.
      else released ||= getPackageBump(text, packageName) !== null;
      continue;
    }
    if (file.filename === "pnpm-lock.yaml") continue;
    if (file.filename !== "package.json")
      throw new Error("Unexpected dependency diff path.");
    manifestChanged = true;
  }
  if (released) return;
  let qualified = false;
  if (manifestChanged) {
    // Compare with the merge base: release commits on main change `version`.
    const { merge_base_commit: mergeBase } = await request(
      `/compare/${pull.base.sha}...${pull.head.sha}`,
    );
    if (!/^[a-f\d]{40}$/u.test(mergeBase?.sha ?? ""))
      throw new Error("Invalid merge base.");
    const before = JSON.parse(await content("package.json", mergeBase.sha));
    const after = JSON.parse(await content("package.json", pull.head.sha));
    if (before.name !== packageName)
      throw new Error("Unknown root package mapping.");
    qualified = qualifyManifest(before, after);
  }
  if (!qualified)
    throw new Error("Lock-only or unknown updates require human assessment.");
  const commits = await list(`/pulls/${number}/commits`);
  const message = `chore: mark dependency update [dependabot skip]`;
  if (
    !commits.length ||
    commits.some(
      (commit) =>
        commit.author?.login !== "dependabot[bot]" &&
        !(
          commit.author?.login === markerAuthor &&
          commit.commit?.message === message
        ),
    )
  )
    throw new Error("Unrelated human commits require assessment.");
  const text = `---\n"${packageName}": patch\n---\n\nRefresh compatible dependencies.\n`;
  if (existing === text) return;
  const parent = await request(`/git/commits/${pull.head.sha}`);
  if (!/^[a-f\d]{40}$/u.test(parent.tree?.sha))
    throw new Error("Invalid parent tree.");
  const blob = await request("/git/blobs", "POST", {
    content: text,
    encoding: "utf-8",
  });
  if (!/^[a-f\d]{40}$/u.test(blob.sha))
    throw new Error("Invalid Git object response.");
  const tree = await request("/git/trees", "POST", {
    base_tree: parent.tree.sha,
    tree: [{ path: marker, mode: "100644", type: "blob", sha: blob.sha }],
  });
  if (!/^[a-f\d]{40}$/u.test(tree.sha))
    throw new Error("Invalid Git object response.");
  const commit = await request("/git/commits", "POST", {
    message,
    tree: tree.sha,
    parents: [pull.head.sha],
  });
  if (!/^[a-f\d]{40}$/u.test(commit.sha))
    throw new Error("Invalid Git object response.");
  const latest = await request(`/pulls/${number}`);
  if (latest.head?.sha !== pull.head.sha)
    throw new Error("Stale pull-request head; no reference updated.");
  const updated = await request(
    `/git/refs/heads/${encodeURIComponent(pull.head.ref)}`,
    "PATCH",
    { sha: commit.sha, force: false },
  );
  if (updated.object?.sha !== commit.sha)
    throw new Error("GitHub did not confirm the marker commit.");
}
main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
