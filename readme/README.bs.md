<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Vještine uređivanja, tokovi rada, dokumentacija i istraživanje na jednom mjestu.</p>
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

### Šta se nalazi ovdje

| Putanja | Svrha |
| --- | --- |
| [`skills/`](../skills/README.md) | Verzionirane vještine uređivanja i tokova rada repozitorija. Svaka mapa sadrži `SKILL.md`, `package.json` i `CHANGELOG.md`. |
| [`docs/`](../docs/) | Tokovi rada, vodiči i bilješke o prijevodima. |
| [`readme/`](../readme/README.hi.md) | Prijevodi README-a na 22 jezika; engleski se nalazi u korijenu. |

### Vještine uređivanja

Verzionirane vještine nalaze se u `skills/<skill-name>/` s `SKILL.md`, `package.json` i `CHANGELOG.md`. Referentni materijal ostaje uz vještinu u `references/`.

> [!TIP]
> Svaka vještina ima svoju verziju, zapis promjena i oznaku izdanja. Korake instalacije i trenutnu tabelu verzija pogledajte u [`skills/README.md`](../skills/README.md).

Tokovi rada, vodiči i istraživačke bilješke pripadaju u `docs/` kao Markdown datoteke.

### Tok rada i upravljanje

Ovaj repozitorij prati issue-first tok rada [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Bez issuea nema posla.** Svaka promjena počinje praćenim issueom, oznakama i miljokazom.
- **Grane i PR-ovi.** Koristite konvencionalnu granu, uključite `Closes #N` u opis PR-a i položite obaveznu provjeru **Issue & label gate**.
- **Ugovor za agente.** Pročitajte [`AGENTS.md`](../AGENTS.md) prije uređivanja.

Potpuni ugovor: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Postavka za uštedu AI tokena: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Lokalne provjere

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Doprinos

Pročitajte [`CONTRIBUTING.md`](../CONTRIBUTING.md) prije otvaranja issuea ili PR-a. Za dodavanje ili poboljšanje prijevoda slijedite [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Pridružite se našoj zajednici</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
