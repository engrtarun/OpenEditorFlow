# Copilot / coding agent instructions

Read [`AGENTS.md`](../AGENTS.md) before doing any work in
`engrtarun/OpenEditorFlow`.

This repository is Tarun's personal catalog of editing skills. Each skill lives
in `skills/<skill-name>/` with its own semantic version, changelog, and GitHub
Release. Historical versions stay downloadable; new installs take the latest
release. Agent-workflow governance lives in `engrtarun/OpenMySet`, not here.

- Keep `package.json` version canonical (`x.y.z`) and add the matching
  `## [<version>]` section to `CHANGELOG.md` before tagging
  `<skill-name>@v<version>`.
- Never commit credentials or runtime files (`accounts.db*`, `accounts.json`,
  `accounts.txt`, `_states/`, `_profiles/`, `_raw_exports/`, `node_modules/`).
- Run `npm run check`, `npm test`, and `node scripts/check-readmes.mjs` before
  finishing changes.
