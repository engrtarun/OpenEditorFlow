# AGENTS.md — OpenEditorFlow

## What this repository is

`engrtarun/OpenEditorFlow` is Tarun's **personal catalog of editing skills**. Each
skill lives in `skills/<skill-name>/` with its own semantic version, changelog,
and GitHub Release. Every historical version stays downloadable; a fresh install
should always pick the latest release.

Agent-workflow skills (issue governance, commit messages, branch naming, token
saving) belong in `engrtarun/OpenMySet`, not here. Do not add OpenMySet's
"no issue, no work" gate to this repository.

## Layout

| Path | Purpose |
| --- | --- |
| `skills/<skill-name>/` | Standalone skill package: `SKILL.md`, `package.json`, `CHANGELOG.md`, plus `scripts/` and `references/`. |
| `skills/README.md` | Version table, install routes, and release checklist. |
| `scripts/release-skill.mjs` | Validates a skill and builds `dist/<skill>-v<version>.zip`. |
| `.github/workflows/release-skill.yml` | Creates the GitHub Release when a `<skill>@v<semver>` tag is pushed. |
| `readme/` | README translations in 22 languages; English lives at root. |

## Releasing a skill

1. Put the new version in `skills/<skill-name>/package.json` (`version` must be
   canonical `x.y.z`) and add the matching `## [<version>]` entry to
   `CHANGELOG.md`.
2. Run `node scripts/release-skill.mjs --tag <skill>@v<version> --dry-run` and
   `npm test`.
3. Commit, push `main`, then push `git tag <skill>@v<version>` and
   `git push origin <skill>@v<version>`. The workflow builds the ZIP and creates
   the Release. Legacy labels such as `v1` get canonical tags
   (`@v1.0.0`) plus a human-friendly alias tag (`<skill>-v1`) on the same commit.

## Hygiene

- Never commit credentials or runtime state: `accounts.db*`, `accounts.json`,
  `accounts.txt`, `_states/`, `_profiles/`, `_raw_exports/`, `node_modules/`,
  lock or temp files. The release builder also denies them.
- Keep `scripts/` free of personal paths or private data; use `$SKILL` and
  placeholders.
- Run `npm run check`, `npm test`, and `node scripts/check-readmes.mjs` before
  finishing changes.
