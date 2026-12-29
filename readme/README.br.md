<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Habilidades de edição, fluxos de trabalho, documentação e pesquisa em um só lugar.</p>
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

### O que tem aqui

| Caminho | Propósito |
| --- | --- |
| [`skills/`](../skills/README.md) | Habilidades versionadas de edição e fluxos de trabalho do repositório. Cada pasta tem `SKILL.md`, `package.json` e `CHANGELOG.md`. |
| [`docs/`](../docs/) | Fluxos de trabalho, guias e notas de tradução. |
| [`readme/`](../readme/README.hi.md) | Traduções do README em 22 idiomas; o inglês fica na raiz. |

### Habilidades de edição

As habilidades versionadas ficam em `skills/<skill-name>/` com `SKILL.md`, `package.json` e `CHANGELOG.md`. O material de referência fica ao lado da habilidade em `references/`.

> [!TIP]
> Cada habilidade tem sua própria versão, changelog e tag de lançamento. Veja [`skills/README.md`](../skills/README.md) para os passos de instalação e a tabela de versões atual.

Fluxos de trabalho, guias e notas de pesquisa ficam em `docs/` como arquivos Markdown.


### Fluxo de trabalho e governança

Este repositório não é um modelo; é um catálogo pessoal de habilidades de edição. Não há issue-label gate nem regras do OpenMySet aqui.

- **Cada habilidade tem sua versão.** Tags `elevenlabs-free-transcribe@<version>` publicam um ZIP por versão.
- **Contrato do agente.** Leia [`AGENTS.md`](../AGENTS.md) antes de editar.

Baixe o ZIP do último GitHub Release e extraia na pasta de habilidades, ou instale via CLI:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

Versões antigas estão disponíveis como assets individuais. Cada ZIP contém uma pasta `<skill-name>/` no nível superior.

### Verificações locais

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### Contribuição

Leia [`CONTRIBUTING.md`](../CONTRIBUTING.md) antes de abrir uma issue ou PR. Para adicionar ou melhorar uma tradução, siga [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Junte-se à nossa comunidade</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
