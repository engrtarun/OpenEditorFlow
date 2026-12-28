<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Δεξιότητες επεξεργασίας, ροές εργασίας, τεκμηρίωση και έρευνα σε ένα σημείο.</p>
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

### Τι υπάρχει εδώ

| Διαδρομή | Σκοπός |
| --- | --- |
| [`skills/`](../skills/README.md) | Εκδόσεις δεξιοτήτων επεξεργασίας και ροών εργασίας αποθετηρίου. Κάθε φάκελος έχει `SKILL.md`, `package.json` και `CHANGELOG.md`. |
| [`docs/`](../docs/) | Ροές εργασίας, οδηγοί και σημειώσεις μετάφρασης. |
| [`readme/`](../readme/README.hi.md) | Μεταφράσεις README σε 22 γλώσσες· τα αγγλικά βρίσκονται στη ρίζα. |

### Δεξιότητες επεξεργασίας

Οι εκδόσεις δεξιοτήτων βρίσκονται στο `skills/<skill-name>/` με `SKILL.md`, `package.json` και `CHANGELOG.md`. Το υλικό αναφοράς μένει δίπλα στη δεξιότητα στο `references/`.

> [!TIP]
> Κάθε δεξιότητα έχει τη δική της έκδοση, αρχείο αλλαγών και ετικέτα κυκλοφορίας. Δείτε το [`skills/README.md`](../skills/README.md) για τα βήματα εγκατάστασης και τον τρέχοντα πίνακα εκδόσεων.

Οι ροές εργασίας, οι οδηγοί και οι ερευνητικές σημειώσεις ανήκουν στο `docs/` ως αρχεία Markdown.

### Ροή εργασίας και διακυβέρνηση

Αυτό το αποθετήριο ακολουθεί τη ροή εργασίας issue-first του [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Χωρίς issue, χωρίς δουλειά.** Κάθε αλλαγή ξεκινά με ένα παρακολουθούμενο issue, ετικέτες και ορόσημο.
- **Κλάδοι και PR.** Χρησιμοποιήστε συμβατικό κλάδο, συμπεριλάβετε `Closes #N` στην περιγραφή του PR και περάστε τον υποχρεωτικό έλεγχο **Issue & label gate**.
- **Σύμβαση πρακτόρων.** Διαβάστε το [`AGENTS.md`](../AGENTS.md) πριν από την επεξεργασία.

Πλήρης σύμβαση: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Ρύθμιση εξοικονόμησης token AI: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Τοπικοί έλεγχοι

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Συνεισφορά

Διαβάστε το [`CONTRIBUTING.md`](../CONTRIBUTING.md) πριν ανοίξετε issue ή PR. Για να προσθέσετε ή να βελτιώσετε μια μετάφραση, ακολουθήστε το [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Γίνετε μέλος της κοινότητάς μας</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
