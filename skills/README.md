# Versioned skills

Each skill is a standalone package under `skills/<skill-name>/`:

- `SKILL.md` — agent instructions
- `package.json` — name, canonical semver version, description, license, published files
- `CHANGELOG.md` — release notes, including an entry for the package version
- `scripts/`, `references/`, `.gitignore` — optional support files

## Latest per skill

<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases/tag/elevenlabs-free-transcribe%40v3.0.3"><img alt="elevenlabs-free-transcribe v3.0.3" src="https://img.shields.io/badge/elevenlabs--free--transcribe-v3.0.3-FF5CA8?style=flat-square" /></a>
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases/tag/meme-insert-pass%40v1.0.0"><img alt="meme-insert-pass v1.0.0" src="https://img.shields.io/badge/meme--insert--pass-v1.0.0-3C873A?style=flat-square" /></a>
</p>

## Catalog

| Skill | Latest | Use it for |
| --- | --- | --- |
| [`elevenlabs-free-transcribe`](elevenlabs-free-transcribe/SKILL.md) | `3.0.3` | Free long-video/audio transcription via ElevenLabs Scribe: temp-mail account rotation, Scribe-ready audio prep, JSON/SRT/VTT export, parallel speedrun. |
| [`meme-insert-pass`](meme-insert-pass/SKILL.md) | `1.0.0` | Canary: meme template audit, contact sheets, clean full-screen video+audio cuts, PiP or SFX insertion, protected-zone checks, cue sheet and QC report. |

## `elevenlabs-free-transcribe` releases

New installs should take **3.0.3 (latest)**. Older versions stay downloadable
from [GitHub Releases](https://github.com/engrtarun/OpenEditorFlow/releases).
Legacy labels (`v1`, `v2`, `v2.1`, `v2.2`) map to canonical semver
(`1.0.0`, `2.0.0`, `2.1.0`, `2.2.0`); friendly alias tags `<skill>-v<legacy-label>`
point at the same commits as the canonical `@v<semver>` tags.

| Legacy label | Canonical version | Tag | Release asset | Status |
| --- | --- | --- | --- | --- |
| v1 | `1.0.0` | `elevenlabs-free-transcribe@v1.0.0` | `elevenlabs-free-transcribe-v1.0.0.zip` | Historical snapshot |
| v2 | `2.0.0` | `elevenlabs-free-transcribe@v2.0.0` | `elevenlabs-free-transcribe-v2.0.0.zip` | Historical snapshot |
| v2.1 | `2.1.0` | `elevenlabs-free-transcribe@v2.1.0` | `elevenlabs-free-transcribe-v2.1.0.zip` | Historical snapshot |
| v2.2 | `2.2.0` | `elevenlabs-free-transcribe@v2.2.0` | `elevenlabs-free-transcribe-v2.2.0.zip` | Historical snapshot |
| v3.0.0 | `3.0.0` | `elevenlabs-free-transcribe@v3.0.0` | `elevenlabs-free-transcribe-v3.0.0.zip` | Historical snapshot |
| v3.0.1 | `3.0.1` | `elevenlabs-free-transcribe@v3.0.1` | `elevenlabs-free-transcribe-v3.0.1.zip` | Historical snapshot |
| v3.0.2 | `3.0.2` | `elevenlabs-free-transcribe@v3.0.2` | `elevenlabs-free-transcribe-v3.0.2.zip` | Historical — broken `pw_speedrun.cjs` |
| v3.0.3 | `3.0.3` | `elevenlabs-free-transcribe@v3.0.3` | `elevenlabs-free-transcribe-v3.0.3.zip` | **Latest / recommended** |

## `meme-insert-pass` releases

Canary `1.0.0`: `meme-insert-pass@v1.0.0` / `meme-insert-pass-v1.0.0.zip`.

## Install a skill

**Option A — ZIP from GitHub Release (latest or any older version):**

```bash
# Latest: https://github.com/engrtarun/OpenEditorFlow/releases/latest
mkdir -p "$HOME/.config/opencode/skills"
unzip elevenlabs-free-transcribe-v3.0.3.zip -d "$HOME/.config/opencode/skills"
```

Each archive contains a top-level `<skill-name>/` folder with the published
files. No credentials or runtime state are included.

**Option B — `skills` CLI:**

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

The CLI installs from the repository's current `main` (the latest version).
Use the ZIP route for a specific historical version.

## Release a skill

1. Update `skills/<skill-name>/package.json` to canonical semver `x.y.z` and add
   the matching `## [<version>]` heading to `CHANGELOG.md`.
2. Verify locally:
   ```bash
   npm run check
   npm test
   node scripts/release-skill.mjs --tag <skill-name>@v<version> --dry-run
   ```
3. Commit to `main`, then push the tag. The `Release skill` workflow validates
   the package, builds `dist/<skill-name>-v<version>.zip`, and publishes the
   GitHub Release:
   ```bash
   git tag <skill-name>@v<version>
   git push origin <skill-name>@v<version>
   ```

The release script rejects a tag whose version does not match `package.json`,
has no section in `CHANGELOG.md`, or contains blocked credential/runtime files.
