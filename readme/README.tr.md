<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Düzenleme becerileri, iş akışları, belgeler ve araştırma tek bir yerde.</p>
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

### Burada neler var

| Yol | Amaç |
| --- | --- |
| [`skills/`](../skills/README.md) | Sürümlenmiş düzenleme ve depo iş akışı becerileri. Her klasörde `SKILL.md`, `package.json` ve `CHANGELOG.md` bulunur. |
| [`docs/`](../docs/) | İş akışları, kılavuzlar ve çeviri notları. |
| [`readme/`](../readme/README.hi.md) | 22 dilde README çevirileri; İngilizcesi kök dizinde. |

### Düzenleme becerileri

Sürümlenmiş beceriler `skills/<skill-name>/` altında `SKILL.md`, `package.json` ve `CHANGELOG.md` ile yer alır. Başvuru materyalleri becerinin yanında `references/` altında kalır.

> [!TIP]
> Her becerinin kendi sürümü, değişiklik günlüğü ve sürüm etiketi vardır. Kurulum adımları ve güncel sürüm tablosu için [`skills/README.md`](../skills/README.md) bölümüne bakın.

İş akışları, kılavuzlar ve araştırma notları Markdown dosyaları olarak `docs/` altında yer alır.

### İş akışı ve yönetişim

Bu depo [OpenMySet](https://github.com/engrtarun/OpenMySet) önce-issue iş akışını izler:

- **Issue yoksa iş yok.** Her değişiklik izlenen bir issue, etiketler ve bir kilometre taşıyla başlar.
- **Dallar ve PR'lar.** Geleneksel bir dal kullanın, PR açıklamasına `Closes #N` ekleyin ve zorunlu **Issue & label gate** kontrolünü geçin.
- **Ajan sözleşmesi.** Düzenlemeden önce [`AGENTS.md`](../AGENTS.md) dosyasını okuyun.

Tam sözleşme: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
AI token tasarrufu kurulumu: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Yerel kontroller

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Katkıda bulunma

Bir issue veya PR açmadan önce [`CONTRIBUTING.md`](../CONTRIBUTING.md) dosyasını okuyun. Çeviri eklemek veya iyileştirmek için [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md) belgesini izleyin.

---

<p align="center">
  <strong>Topluluğumuza katılın</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
