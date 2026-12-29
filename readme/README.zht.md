<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">編輯技能、工作流程、文件與研究，全部集中在一處。</p>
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

### 這裡有什麼

| 路徑 | 用途 |
| --- | --- |
| [`skills/`](../skills/README.md) | 具版本號的編輯與儲存庫工作流程技能。每個資料夾包含 `SKILL.md`、`package.json` 與 `CHANGELOG.md`。 |
| [`docs/`](../docs/) | 工作流程、指南與翻譯說明。 |
| [`readme/`](../readme/README.hi.md) | 22 種語言的 README 翻譯；英文版位於根目錄。 |

### 編輯技能

具版本號的技能位於 `skills/<skill-name>/`，內含 `SKILL.md`、`package.json` 與 `CHANGELOG.md`。參考資料放在技能旁的 `references/` 中。

> [!TIP]
> 每項技能都有自己的版本、變更記錄與發佈標籤。安裝步驟與目前版本表請參閱 [`skills/README.md`](../skills/README.md)。

工作流程、指南與研究筆記以 Markdown 檔案形式放在 `docs/` 中。


### 工作流程與治理

本儲存庫不是範本，而是個人編輯技能目錄。這裡沒有 issue-label gate，也沒有 OpenMySet 規則。

- **每個技能都有自己的版本。** `elevenlabs-free-transcribe@<version>` 標籤為每個版本發布可下載的 ZIP。
- **代理約定。** 編輯前請閱讀 [`AGENTS.md`](../AGENTS.md)。

從最新 GitHub Release 下載 ZIP 並解壓到技能目錄，或透過 CLI 安裝：

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

舊版本可作為單獨的 release 資源下載。每個 ZIP 頂層都有一個 `<skill-name>/` 目錄。

### 本機檢查

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### 貢獻

開啟 issue 或 PR 前請先閱讀 [`CONTRIBUTING.md`](../CONTRIBUTING.md)。新增或改進翻譯請遵循 [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md)。

---

<p align="center">
  <strong>加入我們的社群</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
