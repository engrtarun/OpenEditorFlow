<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Compétences d'édition, workflows, docs et recherche au même endroit.</p>
<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/actions/workflows/issue-label-gate.yml"><img alt="Issue &amp; label gate" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenEditorFlow/issue-label-gate.yml?style=flat-square&label=issue%20gate" /></a>
  <a href="../package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
  <img alt="Built on OpenMySet" src="https://img.shields.io/badge/built%20on-OpenMySet-FF5CA8?style=flat-square" />
  <a href="https://github.com/engrtarun/OpenEditorFlow/actions/workflows/readme-lint.yml"><img alt="README multi-language lint" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenEditorFlow/readme-lint.yml?style=flat-square&label=docs" /></a>
</p>

<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.hi.md">हिन्दी</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
</p>

---

### Ce que contient ce dépôt

| Chemin | Rôle |
| --- | --- |
| [`skills/`](../skills/README.md) | Compétences d'édition et de workflow versionnées. Chaque dossier contient `SKILL.md`, `package.json` et `CHANGELOG.md`. |
| [`docs/`](../docs/) | Workflows, guides et notes de traduction. |
| [`readme/`](../readme/README.hi.md) | Traductions du README en 22 langues ; l'anglais se trouve à la racine. |

### Compétences d'édition

Les compétences versionnées se trouvent dans `skills/<skill-name>/` avec `SKILL.md`, `package.json` et `CHANGELOG.md`. La documentation de référence reste à côté de la compétence dans `references/`.

> [!TIP]
> Chaque compétence a sa propre version, son journal des modifications et son tag de publication. Voir [`skills/README.md`](../skills/README.md) pour les étapes d'installation et le tableau des versions actuelles.

Les workflows, guides et notes de recherche vont dans `docs/` sous forme de fichiers Markdown.

### Workflow et gouvernance

Ce dépôt suit le workflow « issue d'abord » d'[OpenMySet](https://github.com/engrtarun/OpenMySet) :

- **Pas d'issue, pas de travail.** Chaque changement commence par une issue suivie, des labels et un jalon.
- **Branches et PR.** Utilisez une branche conventionnelle, incluez `Closes #N` dans la description de la PR et passez le contrôle obligatoire **Issue & label gate**.
- **Contrat des agents.** Lisez [`AGENTS.md`](../AGENTS.md) avant de modifier.

Contrat complet : [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Configuration d'économie de tokens IA : [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Vérifications locales

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Contribuer

Lisez [`CONTRIBUTING.md`](../CONTRIBUTING.md) avant d'ouvrir une issue ou une PR. Pour ajouter ou améliorer une traduction, suivez [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Rejoignez notre communauté</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
