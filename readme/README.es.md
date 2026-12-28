<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Habilidades de edición, flujos de trabajo, documentación e investigación en un solo lugar.</p>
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

### Qué hay aquí

| Ruta | Propósito |
| --- | --- |
| [`skills/`](../skills/README.md) | Habilidades versionadas de edición y flujos de trabajo del repositorio. Cada carpeta tiene `SKILL.md`, `package.json` y `CHANGELOG.md`. |
| [`docs/`](../docs/) | Flujos de trabajo, guías y notas de traducción. |
| [`readme/`](../readme/README.hi.md) | Traducciones del README en 22 idiomas; el inglés está en la raíz. |

### Habilidades de edición

Las habilidades versionadas viven en `skills/<skill-name>/` con `SKILL.md`, `package.json` y `CHANGELOG.md`. El material de referencia queda junto a la habilidad en `references/`.

> [!TIP]
> Cada habilidad tiene su propia versión, registro de cambios y etiqueta de publicación. Consulta [`skills/README.md`](../skills/README.md) para los pasos de instalación y la tabla de versiones actual.

Los flujos de trabajo, guías y notas de investigación van en `docs/` como archivos Markdown.

### Flujo de trabajo y gobernanza

Este repositorio sigue el flujo de trabajo con prioridad a los issues de [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Sin issue, no hay trabajo.** Cada cambio empieza con un issue registrado, etiquetas y un hito.
- **Ramas y PR.** Usa una rama convencional, incluye `Closes #N` en la descripción del PR y supera la comprobación obligatoria **Issue & label gate**.
- **Contrato de agentes.** Lee [`AGENTS.md`](../AGENTS.md) antes de editar.

Contrato completo: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Configuración de ahorro de tokens de IA: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Comprobaciones locales

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Contribuir

Lee [`CONTRIBUTING.md`](../CONTRIBUTING.md) antes de abrir un issue o PR. Para añadir o mejorar una traducción, sigue [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Únete a nuestra comunidad</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
