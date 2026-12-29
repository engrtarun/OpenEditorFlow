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
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases"><img alt="Releases" src="https://img.shields.io/github/v/release/engrtarun/OpenEditorFlow?style=flat-square&label=latest%20release" /></a>
  <a href="package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
  <img alt="Personal editing skills catalog" src="https://img.shields.io/badge/catalog-personal%20skills-FF5CA8?style=flat-square" />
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
| [`skills/`](skills/README.md) | Personal editing skills. Each folder has a `SKILL.md`, `package.json`, `CHANGELOG.md`, and its own versioned GitHub Release. |
| [`docs/`](docs/) | Guides and translation notes. |
| [`readme/`](readme/README.hi.md) | README translations in 22 languages; English lives at the root. |

### Editing skills

Versioned skills live in `skills/<skill-name>/` with `SKILL.md`, `package.json`,
and `CHANGELOG.md`. Reference material stays next to the skill under
`references/`.

Each skill has its own latest release badge and tag link:

<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases/tag/elevenlabs-free-transcribe%40v3.0.3"><img alt="elevenlabs-free-transcribe v3.0.3" src="https://img.shields.io/badge/elevenlabs--free--transcribe-v3.0.3-FF5CA8?style=flat-square" /></a>
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases/tag/meme-insert-pass%40v1.0.0"><img alt="meme-insert-pass v1.0.0" src="https://img.shields.io/badge/meme--insert--pass-v1.0.0-3C873A?style=flat-square" /></a>
</p>

> [!TIP]
> Every skill carries its own version, changelog, and release tag. New installs
> should take the **latest** release; older versions stay downloadable from
> [`Releases`](https://github.com/engrtarun/OpenEditorFlow/releases). See
> [`skills/README.md`](skills/README.md) for the version table and install steps.

Workflow, guides, and research notes belong in `docs/` as Markdown files.

### Install a skill

Download the ZIP from the latest GitHub Release and extract it into your skills
folder, or install via the `skills` CLI:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

Older versions are available as individual release assets. Each ZIP contains a
top-level `<skill-name>/` folder.

### Local checks

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before adding a skill or translation.
Agent instructions live in [`AGENTS.md`](AGENTS.md); translation rules live in
[`docs/TRANSLATIONS.md`](docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Join our community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
