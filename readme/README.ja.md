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

このリポジトリはテンプレートではなく、編集スキルの個人カタログです。issue-label gate や OpenMySet のルールはありません。

- **各スキルに独自のバージョンがあります。** `elevenlabs-free-transcribe@<version>` タグでバージョンごとの ZIP を公開します。
- **エージェント規約。** 編集前に [`AGENTS.md`](../AGENTS.md) を読んでください。

最新の GitHub Release から ZIP をダウンロードしてスキルフォルダーに展開するか、CLI でインストールします:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

旧バージョンは個別のリリースアセットとして利用できます。各 ZIP の最上位に `<skill-name>/` フォルダーがあります。

### ローカルチェック

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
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
