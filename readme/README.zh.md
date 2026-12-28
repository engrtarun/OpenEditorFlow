<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">编辑技能、工作流、文档与研究，尽在一处。</p>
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

### 这里有什么

| 路径 | 用途 |
| --- | --- |
| [`skills/`](../skills/README.md) | 带版本的编辑与仓库工作流技能。每个文件夹包含 `SKILL.md`、`package.json` 和 `CHANGELOG.md`。 |
| [`docs/`](../docs/) | 工作流、指南和翻译说明。 |
| [`readme/`](../readme/README.hi.md) | 22 种语言的 README 翻译；英文版位于根目录。 |

### 编辑技能

带版本的技能位于 `skills/<skill-name>/`，包含 `SKILL.md`、`package.json` 和 `CHANGELOG.md`。参考资料放在技能旁的 `references/` 中。

> [!TIP]
> 每个技能都有自己的版本、变更日志和发布标签。安装步骤和当前版本表请参见 [`skills/README.md`](../skills/README.md)。

工作流、指南和研究说明以 Markdown 文件形式放在 `docs/` 中。

### 工作流与治理

本仓库遵循 [OpenMySet](https://github.com/engrtarun/OpenMySet) 的 issue 优先工作流：

- **无 issue，不工作。** 每项更改都从受跟踪的 issue、标签和里程碑开始。
- **分支与 PR。** 使用约定式分支，在 PR 描述中包含 `Closes #N`，并通过必需的 **Issue & label gate** 检查。
- **代理约定。** 编辑前请阅读 [`AGENTS.md`](../AGENTS.md)。

完整约定：[`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md)。
AI 省 token 配置：[`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md)。

### 本地检查

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### 贡献

打开 issue 或 PR 前请阅读 [`CONTRIBUTING.md`](../CONTRIBUTING.md)。添加或改进翻译请遵循 [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md)。

---

<p align="center">
  <strong>加入我们的社区</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
