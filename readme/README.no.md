<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Redigeringsferdigheter, arbeidsflyter, dokumentasjon og forskning på ett sted.</p>
<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow/releases"><img alt="Releases" src="https://img.shields.io/github/v/release/engrtarun/OpenEditorFlow?style=flat-square&label=latest%20release" /></a>
  <a href="../package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
  <img alt="Personal editing skills catalog" src="https://img.shields.io/badge/catalog-personal%20skills-FF5CA8?style=flat-square" />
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

### Dette finnes her

| Sti | Formål |
| --- | --- |
| [`skills/`](../skills/README.md) | Versjonerte redigerings- og repo-arbeidsflytferdigheter. Hver mappe har `SKILL.md`, `package.json` og `CHANGELOG.md`. |
| [`docs/`](../docs/) | Arbeidsflyter, veiledninger og oversettelsesnotater. |
| [`readme/`](../readme/README.hi.md) | README-oversettelser på 22 språk; engelsk ligger i roten. |

### Redigeringsferdigheter

Versjonerte ferdigheter ligger i `skills/<skill-name>/` med `SKILL.md`, `package.json` og `CHANGELOG.md`. Referansemateriale ligger ved siden av ferdigheten under `references/`.

> [!TIP]
> Hver ferdighet har sin egen versjon, endringslogg og utgivelsestagg. Se [`skills/README.md`](../skills/README.md) for installasjonstrinn og gjeldende versjonstabell.

Arbeidsflyter, veiledninger og forskningsnotater hører hjemme i `docs/` som Markdown-filer.


### Arbeidsflyt og styring

Dette repositoryet er ikke en mal; det er et personlig katalog over redigeringsferdigheter. Her finnes ingen issue-label gate eller OpenMySet-regler.

- **Hver ferdighet har sin egen versjon.** Tagger `elevenlabs-free-transcribe@<version>` publiserer én ZIP per versjon.
- **Agentkontrakt.** Les [`AGENTS.md`](../AGENTS.md) før redigering.

Last ned ZIP fra siste GitHub Release og pakk ut i ferdighetsmappen, eller installer via CLI:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

Eldre versjoner finnes som individuelle release-assets. Hver ZIP har en `<skill-name>/`-mappe øverst.

### Lokale sjekker

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### Bidra

Les [`CONTRIBUTING.md`](../CONTRIBUTING.md) før du åpner et issue eller en PR. For å legge til eller forbedre en oversettelse, følg [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Bli med i fellesskapet vårt</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
