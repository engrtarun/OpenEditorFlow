# Versioned skills

Each skill is a standalone package under `skills/<skill-name>/`:

- `SKILL.md` - agent instructions
- `package.json` - name, semver version, description, license, published files
- `CHANGELOG.md` - release notes, including an entry for the package version
- `references/`, `LICENSE`, `ATTRIBUTION.md`, `NOTICE` - optional support files

## Skills

| Skill | Version | Source | Use it for |
| --- | --- | --- | --- |
| [`github-issues`](github-issues/SKILL.md) | `1.0.0` | Adapted from `github/awesome-copilot` (MIT) | Search, create, triage, label, assign milestones, link, and close GitHub issues in this repository |
| [`commit-message-storyteller`](commit-message-storyteller/SKILL.md) | `1.0.0` | Vendored from `github/awesome-copilot` (MIT) | Write Conventional Commits and PR narratives that explain **why**, not just what changed |
| [`conventional-branch`](conventional-branch/SKILL.md) | `1.0.0` | Vendored from `github/awesome-copilot` (MIT) | Create and validate branch names following the Conventional Branch specification |
| [`ai-usage-stack`](ai-usage-stack/SKILL.md) | `1.0.0` | Original to OpenMySet (MIT) | Token-saving order of operations: CodeGraph, RTK, Ponytail, Caveman, billion-context, compaction |
| [`ponytail`](ponytail/SKILL.md) | `1.0.0` | Vendored from `DietrichGebert/ponytail` (MIT) | Smallest complete code change; no unrequested abstractions |
| [`caveman`](caveman/SKILL.md) | `1.0.0` | Vendored from `JuliusBrussee/caveman` (Apache-2.0) | Terse replies with technical payload kept verbatim |

## Install a skill

Copy the skill folder into your project, or download the release archive from
the matching GitHub Release and extract it:

```bash
mkdir -p .opencode/skill
unzip github-issues-v1.0.0.zip -d .opencode/skill
```

The archive contains a top-level `<skill-name>/` folder with every file listed
in the skill package.

## Release a skill

1. Update `version` in `skills/<skill-name>/package.json` using semantic
   versioning, and add the same version heading to `CHANGELOG.md`.
2. Merge the change to `main` through a reviewed PR.
3. Validate locally with `--dry-run`:
   ```bash
   node scripts/release-skill.mjs --tag <skill-name>@v<version> --dry-run
   ```
4. Push the matching tag. The `Release skill` workflow validates the tag,
   builds `dist/<skill-name>-v<version>.zip`, and creates a GitHub Release:
   ```bash
   git tag <skill-name>@v<version>
   git push origin <skill-name>@v<version>
   ```

The release script rejects a tag whose version does not match `package.json`
or has no section in `CHANGELOG.md`.

## Mandatory pairing

Before any work in this repository:

1. Load or read `github-issues` and search/create the tracked issue
   (`AGENTS.md`: no issue, no work).
2. Use `conventional-branch` for the branch name.
3. Use `commit-message-storyteller` for the commit message and PR narrative, and
   reference the issue (`Refs #N` / `Closes #N`) in the PR description.
4. Attach valid orthogonal labels and a milestone, then pass the required
   **Issue & label gate** check.

## Attribution

`github-issues`, `commit-message-storyteller` and `conventional-branch` are
derived from
[`github/awesome-copilot`](https://github.com/github/awesome-copilot) at commit
`72b50b3a8e3730d0d4f715cb8202740894414f74` under the MIT License.
`ponytail` is vendored from `DietrichGebert/ponytail` under MIT and `caveman`
from `JuliusBrussee/caveman` under Apache-2.0; `ai-usage-stack` is original to
OpenMySet under MIT. See each skill's `ATTRIBUTION.md` and license files for
details.
