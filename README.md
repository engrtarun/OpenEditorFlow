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
| [`.opencode/skill/`](.opencode/skill/README.md) | Reusable editing and repo-workflow skills. One folder per skill with a `SKILL.md`. |
| [`docs/`](docs/) | Workflows, guides, and research notes. |
| `.github/` | Issue forms, PR governance gate, and brand assets. |

### Editing skills

Editing skills go in `.opencode/skill/<skill-name>/SKILL.md` so any OpenCode
agent working in this repo can load them. Reference material for a skill stays
next to that skill under `references/`.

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
```

### Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or PR.
