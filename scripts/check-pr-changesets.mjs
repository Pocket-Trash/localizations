import {
  checkDependabotMarker,
  StaleMarkerError,
} from "./dependabot-marker.mjs";

const PACKAGE_NAME = "@pocket-trash/localizations";
const bumpPriority = ["patch", "minor", "major"];

export function checkChangesets(files, packageName = PACKAGE_NAME) {
  const changesets = files.filter(
    ({ filename }) =>
      filename.startsWith(".changeset/") &&
      filename.endsWith(".md") &&
      filename !== ".changeset/README.md",
  );

  let bump = null;

  for (const file of changesets) {
    const fileBump = getPackageBump(file.content ?? "", packageName);
    if (
      fileBump &&
      (!bump || bumpPriority.indexOf(fileBump) > bumpPriority.indexOf(bump))
    ) {
      bump = fileBump;
    }
  }

  return { bump, hasRelease: bump !== null };
}

export function getPackageBump(content, packageName = PACKAGE_NAME) {
  const frontmatter = content.match(/^---\n([\s\S]*?)\n---/)?.[1];
  if (!frontmatter) return null;

  for (const line of frontmatter.split("\n")) {
    const match = line
      .trim()
      .match(/^['"]?([^'":]+)['"]?:\s*(patch|minor|major)$/);
    if (match?.[1] === packageName) return match[2];
  }

  return null;
}

async function main() {
  const { files, changesets } = await getPullRequestFiles();
  const result = checkChangesets(changesets);
  let markerError;

  if (result.hasRelease) {
    try {
      await checkPullRequestMarker(files, changesets);
    } catch (error) {
      // Other errors throw before any output, so the label stays as it was.
      if (!(error instanceof StaleMarkerError)) throw error;
      markerError = error;
    }
  }

  if (process.env.GITHUB_OUTPUT) {
    // A rejected marker clears the release label instead of keeping its bump.
    const bump = markerError ? "" : (result.bump ?? "");
    await appendFile(process.env.GITHUB_OUTPUT, `checked=true\nbump=${bump}\n`);
  }

  if (markerError) throw markerError;
  if (!result.hasRelease) {
    throw new Error(`Add a release changeset for ${PACKAGE_NAME}.`);
  }
}

async function checkPullRequestMarker(files, changesets) {
  const { owner, repo, pullNumber, headers } = githubContext();
  const api = `https://api.github.com/repos/${owner}/${repo}`;
  const pull = await fetchJson(`${api}/pulls/${pullNumber}`, headers);
  const sha = /^[a-f\d]{40}$/;
  await checkDependabotMarker({
    number: pull.number,
    author: pull.user?.login,
    files,
    releases: changesets
      .filter(({ content }) => getPackageBump(content) !== null)
      .map(({ filename }) => filename),
    readManifests: async () => {
      if (!sha.test(pull.base?.sha ?? "") || !sha.test(pull.head?.sha ?? ""))
        throw new Error("Invalid pull request base or head.");
      const compare = await fetchJson(
        `${api}/compare/${pull.base.sha}...${pull.head.sha}`,
        headers,
      );
      const mergeBase = compare.merge_base_commit?.sha ?? "";
      if (!sha.test(mergeBase)) throw new Error("Invalid merge base.");
      return Promise.all(
        [mergeBase, pull.head.sha].map((ref) =>
          fetchRaw(`${api}/contents/package.json?ref=${ref}`, headers),
        ),
      );
    },
  });
}

function githubContext() {
  const token = requiredEnv("GITHUB_TOKEN");
  const [owner, repo] = requiredEnv("GITHUB_REPOSITORY").split("/");
  const pullNumber = requiredEnv("PR_NUMBER");
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  return { owner, repo, pullNumber, headers };
}

async function getPullRequestFiles() {
  const { owner, repo, pullNumber, headers } = githubContext();
  const files = [];
  const changesets = [];

  for (let page = 1; ; page += 1) {
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${pullNumber}/files?per_page=100&page=${page}`;
    const response = await fetch(url, { headers });
    if (!response.ok)
      throw new Error(
        `GitHub files API failed: ${response.status} ${await response.text()}`,
      );

    const pageFiles = await response.json();
    if (!pageFiles.length) break;

    for (const file of pageFiles) {
      files.push({ filename: file.filename, status: file.status });
      if (
        file.filename.startsWith(".changeset/") &&
        file.filename.endsWith(".md") &&
        file.filename !== ".changeset/README.md" &&
        file.status !== "removed"
      ) {
        changesets.push({
          filename: file.filename,
          content: await fetchRaw(file.contents_url, headers),
        });
      }
    }
  }

  return { files, changesets };
}

async function fetchJson(url, headers) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(
      `GitHub API failed: ${response.status} ${await response.text()}`,
    );
  }
  return response.json();
}

async function fetchRaw(url, headers) {
  const response = await fetch(url, {
    headers: { ...headers, Accept: "application/vnd.github.raw" },
  });
  if (!response.ok)
    throw new Error(
      `GitHub raw file API failed: ${response.status} ${await response.text()}`,
    );
  return response.text();
}

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
}

async function appendFile(path, content) {
  const { appendFile } = await import("node:fs/promises");
  await appendFile(path, content);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
