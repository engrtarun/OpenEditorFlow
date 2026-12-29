<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Competenze di editing, workflow, documentazione e ricerca in un unico posto.</p>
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

### Cosa c'è qui

| Percorso | Scopo |
| --- | --- |
| [`skills/`](../skills/README.md) | Competenze versionate di editing e workflow del repository. Ogni cartella contiene `SKILL.md`, `package.json` e `CHANGELOG.md`. |
| [`docs/`](../docs/) | Workflow, guide e note di traduzione. |
| [`readme/`](../readme/README.hi.md) | Traduzioni del README in 22 lingue; l'inglese si trova nella radice. |

### Competenze di editing

Le competenze versionate si trovano in `skills/<skill-name>/` con `SKILL.md`, `package.json` e `CHANGELOG.md`. Il materiale di riferimento resta accanto alla competenza in `references/`.

> [!TIP]
> Ogni competenza ha la propria versione, changelog e tag di rilascio. Vedi [`skills/README.md`](../skills/README.md) per i passaggi di installazione e la tabella delle versioni attuali.

Workflow, guide e note di ricerca vanno in `docs/` come file Markdown.


### Workflow e governance

Questo repository non è un modello; è un catalogo personale di competenze di editing. Qui non ci sono issue-label gate né regole OpenMySet.

- **Ogni competenza ha la sua versione.** I tag `elevenlabs-free-transcribe@<version>` pubblicano uno ZIP per versione.
- **Contratto dell'agente.** Leggi [`AGENTS.md`](../AGENTS.md) prima di modificare.

Scarica lo ZIP dall'ultima release GitHub ed estrai nella cartella delle competenze, oppure installa via CLI:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

Le versioni precedenti sono disponibili come asset singoli. Ogni ZIP contiene una cartella `<skill-name>/` al livello superiore.

### Controlli locali

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### Contribuire

Leggi [`CONTRIBUTING.md`](../CONTRIBUTING.md) prima di aprire una issue o una PR. Per aggiungere o migliorare una traduzione, segui [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Unisciti alla nostra community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
