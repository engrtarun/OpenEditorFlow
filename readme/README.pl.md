<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Umiejętności edycji, przepływy pracy, dokumentacja i badania w jednym miejscu.</p>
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

### Co tu jest

| Ścieżka | Przeznaczenie |
| --- | --- |
| [`skills/`](../skills/README.md) | Wersjonowane umiejętności edycji i przepływów pracy repozytorium. Każdy folder ma `SKILL.md`, `package.json` i `CHANGELOG.md`. |
| [`docs/`](../docs/) | Przepływy pracy, przewodniki i notatki o tłumaczeniach. |
| [`readme/`](../readme/README.hi.md) | Tłumaczenia README w 22 językach; angielska wersja jest w katalogu głównym. |

### Umiejętności edycji

Wersjonowane umiejętności znajdują się w `skills/<skill-name>/` i zawierają `SKILL.md`, `package.json` oraz `CHANGELOG.md`. Materiały referencyjne są obok umiejętności w `references/`.

> [!TIP]
> Każda umiejętność ma własną wersję, changelog i tag wydania. Kroki instalacji i aktualną tabelę wersji znajdziesz w [`skills/README.md`](../skills/README.md).

Przepływy pracy, przewodniki i notatki badawcze trafiają do `docs/` jako pliki Markdown.

### Przepływ pracy i ład

To repozytorium stosuje podejście issue-first z [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Brak issue, brak pracy.** Każda zmiana zaczyna się od śledzonego issue, etykiet i kamienia milowego.
- **Gałęzie i PR-y.** Użyj gałęzi zgodnej z konwencją, dodaj `Closes #N` w opisie PR i przejdź wymagany test **Issue & label gate**.
- **Kontrakt agentów.** Przeczytaj [`AGENTS.md`](../AGENTS.md) przed edycją.

Pełny kontrakt: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Konfiguracja oszczędzania tokenów AI: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Lokalne testy

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Współpraca

Przeczytaj [`CONTRIBUTING.md`](../CONTRIBUTING.md) przed otwarciem issue lub PR. Aby dodać lub poprawić tłumaczenie, postępuj zgodnie z [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Dołącz do naszej społeczności</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
