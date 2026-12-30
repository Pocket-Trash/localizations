import { isDeepStrictEqual } from "node:util";

// Shared by the Dependabot Changeset writer and the required Changeset check.

/** A generated Dependabot marker that no longer matches its PR. */
export class StaleMarkerError extends Error {}

/**
 * Recognizes a stable exact/caret/tilde version without broad ranges or tags.
 * @param value - Dependency declaration.
 * @returns Numeric major/minor/patch tuple.
 * @throws When a declaration requires human assessment.
 */
function version(value) {
  const match =
    typeof value === "string" &&
    value.match(/^[~^]?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/u);
  if (!match)
    throw new Error("Unknown dependency version requires human assessment.");
  const parts = match.slice(1).map(Number);
  if (!parts.every(Number.isSafeInteger))
    throw new Error("Version exceeds the supported numeric range.");
  return parts;
}

/**
 * Qualifies dependency-only stable patch/minor changes in the root manifest.
 * @param before - Trusted base manifest.
 * @param after - Untrusted head JSON data.
 * @returns Whether at least one dependency version increased.
 * @throws When any unrelated or major change is present.
 */
export function qualifyManifest(before, after) {
  const oldRest = structuredClone(before);
  const newRest = structuredClone(after);
  let changed = false;
  for (const group of [
    "dependencies",
    "devDependencies",
    "optionalDependencies",
    "peerDependencies",
  ]) {
    const previous = before[group] ?? {};
    const next = after[group] ?? {};
    if (
      !isDeepStrictEqual(Object.keys(previous).sort(), Object.keys(next).sort())
    )
      throw new Error(
        "Adding or removing dependencies requires human assessment.",
      );
    for (const [name, target] of Object.entries(next)) {
      if (target === previous[name]) continue;
      const oldVersion = version(previous[name]);
      const newVersion = version(target);
      if (
        oldVersion[0] !== newVersion[0] ||
        (oldVersion[0] === 0 && oldVersion[1] !== newVersion[1]) ||
        newVersion[1] < oldVersion[1] ||
        (newVersion[1] === oldVersion[1] && newVersion[2] <= oldVersion[2])
      )
        throw new Error(
          "Major, downgraded or unchanged versions require human assessment.",
        );
      changed = true;
    }
    delete oldRest[group];
    delete newRest[group];
  }
  if (!isDeepStrictEqual(oldRest, newRest))
    throw new Error("Unrelated manifest changes are forbidden.");
  return changed;
}

/**
 * Rejects Dependabot's generated marker once the PR no longer holds a stable
 * patch or minor dependency update, for example after Dependabot rebased it
 * onto a major release. A human-written release Changeset beside the marker
 * overrides it.
 * @param options - Pull request facts.
 * @param options.number - Pull request number.
 * @param options.author - Pull request author login.
 * @param options.files - Changed files with `filename` and `status`.
 * @param options.releases - Changeset paths the required check accepts.
 * @param options.readManifests - Reads package.json text at the merge base and
 * head, with `null` for a missing file.
 * @returns Completion when the marker is absent, overridden or still valid.
 * @rejects With `StaleMarkerError` when the marker no longer matches a
 * qualifying update, or with the reader's error when a read fails.
 */
export async function checkDependabotMarker({
  number,
  author,
  files,
  releases,
  readManifests,
}) {
  const marker = `.changeset/dependabot-${number}.md`;
  if (
    author !== "dependabot[bot]" ||
    releases.length !== 1 ||
    releases[0] !== marker
  )
    return;
  const recovery = `Delete ${marker} and add a reviewed Changeset.`;
  const manifest = files.find(({ filename }) => filename === "package.json");
  if (manifest && manifest.status !== "modified")
    throw new StaleMarkerError(
      `${marker} needs human review: package.json was ${manifest.status}. ${recovery}`,
    );
  if (manifest) {
    // A failed read is not a verdict on the marker, so it propagates as is.
    const texts = await readManifests();
    try {
      if (texts.includes(null)) throw new Error("package.json is missing.");
      const [before, after] = texts.map((text) => JSON.parse(text));
      if (qualifyManifest(before, after)) return;
    } catch (error) {
      throw new StaleMarkerError(
        `${marker} needs human review: ${error.message} ${recovery}`,
        { cause: error },
      );
    }
  }
  throw new StaleMarkerError(
    `${marker} no longer matches a patch or minor dependency update. ${recovery}`,
  );
}
