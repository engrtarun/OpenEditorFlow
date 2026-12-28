<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">संपादन कौशल, वर्कफ़्लो, दस्तावेज़ और शोध — सब एक ही जगह।</p>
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

### यहाँ क्या है

| पथ | उद्देश्य |
| --- | --- |
| [`skills/`](../skills/README.md) | वर्शन वाले संपादन और रेपो-वर्कफ़्लो कौशल। हर फ़ोल्डर में `SKILL.md`, `package.json` और `CHANGELOG.md` होते हैं। |
| [`docs/`](../docs/) | वर्कफ़्लो, गाइड और अनुवाद नोट्स। |
| [`readme/`](../readme/README.hi.md) | 22 भाषाओं में README अनुवाद; अंग्रेज़ी रूट में रहती है। |

### संपादन कौशल

वर्शन वाले कौशल `skills/<skill-name>/` में `SKILL.md`, `package.json` और `CHANGELOG.md` के साथ रहते हैं। संदर्भ सामग्री कौशल के पास `references/` में रहती है।

> [!TIP]
> हर कौशल का अपना वर्शन, चेंजलॉग और रिलीज़ टैग होता है। इंस्टॉल के चरण और मौजूदा वर्शन तालिका के लिए [`skills/README.md`](../skills/README.md) देखें।

वर्कफ़्लो, गाइड और शोध नोट्स Markdown फ़ाइलों के रूप में `docs/` में रहते हैं।

### वर्कफ़्लो और गवर्नेंस

यह रेपो [OpenMySet](https://github.com/engrtarun/OpenMySet) के issue-first वर्कफ़्लो का पालन करता है:

- **कोई इश्यू नहीं, कोई काम नहीं।** हर बदलाव ट्रैक किए गए इश्यू, लेबल और माइलस्टोन से शुरू होता है।
- **ब्रांच और PR।** पारंपरिक ब्रांच का उपयोग करें, PR विवरण में `Closes #N` शामिल करें, और ज़रूरी **Issue & label gate** जाँच पास करें।
- **एजेंट अनुबंध।** संपादन से पहले [`AGENTS.md`](../AGENTS.md) पढ़ें।

पूरा अनुबंध: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md)।
AI टोकन-बचत सेटअप: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md)।

### स्थानीय जाँच

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### योगदान

इश्यू या PR खोलने से पहले [`CONTRIBUTING.md`](../CONTRIBUTING.md) पढ़ें। अनुवाद जोड़ने या सुधारने के लिए [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md) का पालन करें।

---

<p align="center">
  <strong>हमारे समुदाय से जुड़ें</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
