# System Instructions

- Pocket Trash skills come from the `pt` plugin (`https://github.com/Pocket-Trash/skills`), the single source of truth for Codex and Claude Code. Use them by their plugin names, such as `$pt:commit` or `/pt:commit`. This repo commits no skill copies; change skills in the `skills` repo.
- After code changes, run:
  - `pnpm format`
  - `pnpm lint`
  - `pnpm test`
- For documentation-only changes, run only `pnpm format`.
