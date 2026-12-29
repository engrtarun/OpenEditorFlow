# Contributing

`engrtarun/OpenEditorFlow` is Tarun's personal catalog of editing skills. Each
skill has its own version, changelog, and GitHub Release.

## Add or update a skill

1. Work in `skills/<skill-name>/`. Every skill package needs:
   - `SKILL.md` (with `name`, `description`, and `version` in frontmatter)
   - `package.json` (`@openeditorflow/skill-<skill-name>`, canonical `x.y.z`
     version, `description`, `license`, `files`)
   - `CHANGELOG.md` with a `## [<version>]` section
2. Never include credentials or runtime state: `accounts.db*`, `accounts.json`,
   `accounts.txt`, `_states/`, `_profiles/`, `_raw_exports/`, `node_modules/`,
   lock or temp files. Use `$SKILL` and placeholders instead of personal paths.
3. Verify locally:
   ```bash
   npm run check
   npm test
   node scripts/check-readmes.mjs
   node scripts/release-skill.mjs --tag <skill-name>@v<version> --dry-run
   ```
4. Commit to `main`, then tag and push to publish:
   ```bash
   git tag <skill-name>@v<version>
   git push origin <skill-name>@v<version>
   ```
   The `Release skill` workflow builds `<skill-name>-v<version>.zip` and creates
   the GitHub Release. Legacy labels such as `v1` map to canonical `1.0.0` and
   get a friendly alias tag `<skill-name>-v1`.

## Translations

The README ships in 23 languages. Follow [`docs/TRANSLATIONS.md`](docs/TRANSLATIONS.md):
`config/languages.json` is the single source of truth for the language bar, and
the `README multi-language lint` workflow validates every README.

## Security and hygiene

- Never paste API keys, tokens, cookies, `.env` values, or private user data into
  commits, issues, logs, or screenshots.
- Leave unrelated dirty files and generated artifacts untouched.
