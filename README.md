<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenEditorFlow logo" width="820">
    </picture>
  </a>
</p>
<p align="center">Editing skills, workflows, docs, and research in one place.</p>
<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/actions/workflows/issue-label-gate.yml"><img alt="Issue &amp; label gate" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenEditorFlow/issue-label-gate.yml?style=flat-square&label=issue%20gate" /></a>
  <a href="package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
  <img alt="Built on OpenMySet" src="https://img.shields.io/badge/built%20on-OpenMySet-FF5CA8?style=flat-square" />
</p>

---

### What lives here

| Path | Purpose |
| --- | --- |
| [`skills/`](skills/README.md) | Versioned editing and repo-workflow skills. Each folder has a `SKILL.md`, `package.json`, and `CHANGELOG.md`. |
| [`docs/`](docs/) | Workflows, guides, and research notes. |
| `.github/` | Issue forms, PR governance gate, and brand assets. |

### Editing skills

Versioned skills live in `skills/<skill-name>/` with `SKILL.md`, `package.json`,
and `CHANGELOG.md`. Reference material stays next to the skill under
`references/`. See [`skills/README.md`](skills/README.md) for versions and
release steps.

Workflow, guides, and research notes belong in `docs/` as Markdown files.

### Workflow and governance

This repository follows the [OpenMySet](https://github.com/engrtarun/OpenMySet)
issue-first workflow:

- **No issue, no work.** Every change starts with a tracked issue, labels, and a
  milestone.
- **Branches and PRs.** Use a conventional branch, include `Closes #N` in the PR
  description, and pass the required **Issue & label gate** check.
- **Agent contract.** Read [`AGENTS.md`](AGENTS.md) before editing.

Full contract: [`docs/GITHUB_ISSUES_WORKFLOW.md`](docs/GITHUB_ISSUES_WORKFLOW.md).
AI token-saving setup: [`docs/AI_USAGE_OPTIMIZATION.md`](docs/AI_USAGE_OPTIMIZATION.md).

### Local checks

```bash
npm test
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or PR.
