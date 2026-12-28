<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Навыки редактирования, рабочие процессы, документация и исследования в одном месте.</p>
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

### Что здесь есть

| Путь | Назначение |
| --- | --- |
| [`skills/`](../skills/README.md) | Версионируемые навыки редактирования и рабочих процессов репозитория. В каждой папке есть `SKILL.md`, `package.json` и `CHANGELOG.md`. |
| [`docs/`](../docs/) | Рабочие процессы, руководства и заметки о переводах. |
| [`readme/`](../readme/README.hi.md) | Переводы README на 22 языка; английская версия находится в корне. |

### Навыки редактирования

Версионируемые навыки лежат в `skills/<skill-name>/` вместе с `SKILL.md`, `package.json` и `CHANGELOG.md`. Справочные материалы находятся рядом с навыком в `references/`.

> [!TIP]
> У каждого навыка своя версия, журнал изменений и тег релиза. Инструкции по установке и таблица текущих версий — в [`skills/README.md`](../skills/README.md).

Рабочие процессы, руководства и исследовательские заметки хранятся в `docs/` в виде файлов Markdown.

### Рабочий процесс и управление

Этот репозиторий следует подходу «сначала issue» от [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Нет issue — нет работы.** Каждое изменение начинается с отслеживаемого issue, меток и этапа.
- **Ветки и PR.** Используйте ветку по соглашению, добавляйте `Closes #N` в описание PR и проходите обязательную проверку **Issue & label gate**.
- **Контракт агентов.** Прочитайте [`AGENTS.md`](../AGENTS.md) перед редактированием.

Полный контракт: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Настройка экономии токенов ИИ: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Локальные проверки

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Участие

Прочитайте [`CONTRIBUTING.md`](../CONTRIBUTING.md) перед созданием issue или PR. Чтобы добавить или улучшить перевод, следуйте [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Присоединяйтесь к нашему сообществу</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
