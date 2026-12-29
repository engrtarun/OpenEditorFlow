<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">এডিটিং স্কিল, ওয়ার্কফ্লো, ডকুমেন্টেশন ও গবেষণা—সব এক জায়গায়।</p>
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

### এখানে কী আছে

| পাথ | উদ্দেশ্য |
| --- | --- |
| [`skills/`](../skills/README.md) | ভার্সনযুক্ত এডিটিং ও রেপো-ওয়ার্কফ্লো স্কিল। প্রতিটি ফোল্ডারে `SKILL.md`, `package.json` ও `CHANGELOG.md` থাকে। |
| [`docs/`](../docs/) | ওয়ার্কফ্লো, গাইড ও অনুবাদ নোট। |
| [`readme/`](../readme/README.hi.md) | ২২টি ভাষায় README অনুবাদ; ইংরেজি সংস্করণ রুটে আছে। |

### এডিটিং স্কিল

ভার্সনযুক্ত স্কিলগুলো `skills/<skill-name>/`-এ `SKILL.md`, `package.json` ও `CHANGELOG.md` সহ থাকে। রেফারেন্স উপকরণ স্কিলের পাশে `references/`-এ থাকে।

> [!TIP]
> প্রতিটি স্কিলের নিজস্ব ভার্সন, চেঞ্জলগ ও রিলিজ ট্যাগ আছে। ইনস্টল ধাপ ও বর্তমান ভার্সন তালিকার জন্য [`skills/README.md`](../skills/README.md) দেখুন।

ওয়ার্কফ্লো, গাইড ও গবেষণা নোট Markdown ফাইল হিসেবে `docs/`-এ থাকে।


### ওয়ার্কফ্লো ও গভর্নেন্স

এই রিপো কোনো টেমপ্লেট নয়; এটি ব্যক্তিগত এডিটিং স্কিলের ক্যাটালগ। এখানে issue-label gate বা OpenMySet নিয়ম নেই।

- **প্রতিটি স্কিলের নিজস্ব ভার্সন আছে।** `elevenlabs-free-transcribe@<version>` ট্যাগ প্রতিটি ভার্সনের ZIP প্রকাশ করে।
- **এজেন্ট চুক্তি।** সম্পাদনার আগে [`AGENTS.md`](../AGENTS.md) পড়ুন।

সর্বশেষ GitHub Release থেকে ZIP ডাউনলোড করে স্কিল ফোল্ডারে নিকালুন, অথবা CLI দিয়ে ইনস্টল করুন:

```bash
npx skills add engrtarun/OpenEditorFlow --skill elevenlabs-free-transcribe -y
```

পুরনো ভার্সন আলাদা release asset হিসেবে পাওয়া যায়। প্রতিটি ZIP-এর শীর্ষে `<skill-name>/` ফোল্ডার থাকে।

### স্থানীয় পরীক্ষা

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v3.0.3 --dry-run
```

### অবদান রাখা

ইস্যু বা PR খোলার আগে [`CONTRIBUTING.md`](../CONTRIBUTING.md) পড়ুন। অনুবাদ যোগ বা উন্নত করতে [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md) অনুসরণ করুন।

---

<p align="center">
  <strong>আমাদের কমিউনিটিতে যোগ দিন</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
