<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">編集スキル、ワークフロー、ドキュメント、リサーチを一か所に。</p>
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

### このリポジトリにあるもの

| パス | 目的 |
| --- | --- |
| [`skills/`](../skills/README.md) | バージョン管理された編集・リポジトリワークフローのスキル。各フォルダーに `SKILL.md`、`package.json`、`CHANGELOG.md` があります。 |
| [`docs/`](../docs/) | ワークフロー、ガイド、翻訳メモ。 |
| [`readme/`](../readme/README.hi.md) | 22 言語の README 翻訳。英語版はルートにあります。 |

### 編集スキル

バージョン管理されたスキルは `skills/<skill-name>/` にあり、`SKILL.md`、`package.json`、`CHANGELOG.md` を含みます。参考資料はスキルの隣の `references/` に置きます。

> [!TIP]
> 各スキルには独自のバージョン、変更履歴、リリースタグがあります。インストール手順と現在のバージョン一覧は [`skills/README.md`](../skills/README.md) を参照してください。

ワークフロー、ガイド、リサーチメモは Markdown ファイルとして `docs/` に置きます。

### ワークフローとガバナンス

このリポジトリは [OpenMySet](https://github.com/engrtarun/OpenMySet) の issue ファーストのワークフローに従います:

- **issue がなければ作業なし。** すべての変更は追跡された issue、ラベル、マイルストーンから始まります。
- **ブランチと PR。** 規約に沿ったブランチを使い、PR の説明に `Closes #N` を含め、必須の **Issue & label gate** チェックに合格してください。
- **エージェント規約。** 編集前に [`AGENTS.md`](../AGENTS.md) を読んでください。

完全な規約: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md)。
AI トークン節約の設定: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md)。

### ローカルチェック

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### コントリビュート

issue や PR を開く前に [`CONTRIBUTING.md`](../CONTRIBUTING.md) を読んでください。翻訳の追加・改善は [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md) に従ってください。

---

<p align="center">
  <strong>コミュニティに参加する</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
