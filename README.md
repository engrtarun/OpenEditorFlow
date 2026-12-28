<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Editing skills, workflows, docs, and research in one place.</p>
<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/actions/workflows/issue-label-gate.yml"><img alt="Issue &amp; label gate" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenEditorFlow/issue-label-gate.yml?style=flat-square&label=issue%20gate" /></a>
  <a href="package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
  <img alt="Built on OpenMySet" src="https://img.shields.io/badge/built%20on-OpenMySet-FF5CA8?style=flat-square" />
  <a href="https://github.com/engrtarun/OpenEditorFlow/actions/workflows/readme-lint.yml"><img alt="README multi-language lint" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenEditorFlow/readme-lint.yml?style=flat-square&label=docs" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="readme/README.hi.md">हिन्दी</a> |
  <a href="readme/README.zh.md">简体中文</a> |
  <a href="readme/README.zht.md">繁體中文</a> |
  <a href="readme/README.ko.md">한국어</a> |
  <a href="readme/README.de.md">Deutsch</a> |
  <a href="readme/README.es.md">Español</a> |
  <a href="readme/README.fr.md">Français</a> |
  <a href="readme/README.it.md">Italiano</a> |
  <a href="readme/README.da.md">Dansk</a> |
  <a href="readme/README.ja.md">日本語</a> |
  <a href="readme/README.pl.md">Polski</a> |
  <a href="readme/README.ru.md">Русский</a> |
  <a href="readme/README.bs.md">Bosanski</a> |
  <a href="readme/README.ar.md">العربية</a> |
  <a href="readme/README.no.md">Norsk</a> |
  <a href="readme/README.br.md">Português (Brasil)</a> |
  <a href="readme/README.th.md">ไทย</a> |
  <a href="readme/README.tr.md">Türkçe</a> |
  <a href="readme/README.uk.md">Українська</a> |
  <a href="readme/README.bn.md">বাংলা</a> |
  <a href="readme/README.gr.md">Ελληνικά</a> |
  <a href="readme/README.vi.md">Tiếng Việt</a>
</p>

---

### What lives here

| Path | Purpose |
| --- | --- |
| [`skills/`](skills/README.md) | Versioned editing and repo-workflow skills. Each folder has a `SKILL.md`, `package.json`, and `CHANGELOG.md`. |
| [`docs/`](docs/) | Workflows, guides, and translation notes. |
| [`readme/`](readme/README.hi.md) | README translations in 22 languages; English lives at the root. |

### Editing skills

Versioned skills live in `skills/<skill-name>/` with `SKILL.md`, `package.json`,
and `CHANGELOG.md`. Reference material stays next to the skill under
`references/`.

> [!TIP]
> Every skill carries its own version, changelog, and release tag. See [`skills/README.md`](skills/README.md) for install steps and the current version table.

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
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or PR. To add
or improve a translation, follow [`docs/TRANSLATIONS.md`](docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Join our community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
