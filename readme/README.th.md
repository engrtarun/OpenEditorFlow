<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">ทักษะการตัดต่อ เวิร์กโฟลว์ เอกสาร และงานวิจัย รวมไว้ในที่เดียว</p>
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

### มีอะไรที่นี่

| เส้นทาง | วัตถุประสงค์ |
| --- | --- |
| [`skills/`](../skills/README.md) | ทักษะการตัดต่อและเวิร์กโฟลว์ของรีโปแบบมีเวอร์ชัน แต่ละโฟลเดอร์มี `SKILL.md`, `package.json` และ `CHANGELOG.md` |
| [`docs/`](../docs/) | เวิร์กโฟลว์ คู่มือ และบันทึกการแปล |
| [`readme/`](../readme/README.hi.md) | คำแปล README ใน 22 ภาษา ส่วนภาษาอังกฤษอยู่ที่รูท |

### ทักษะการตัดต่อ

ทักษะแบบมีเวอร์ชันอยู่ใน `skills/<skill-name>/` พร้อม `SKILL.md`, `package.json` และ `CHANGELOG.md` เอกสารอ้างอิงอยู่ข้างทักษะใน `references/`

> [!TIP]
> ทุกทักษะมีเวอร์ชัน บันทึกการเปลี่ยนแปลง และแท็กการเผยแพร่ของตัวเอง ดูขั้นตอนการติดตั้งและตารางเวอร์ชันปัจจุบันได้ที่ [`skills/README.md`](../skills/README.md)

เวิร์กโฟลว์ คู่มือ และบันทึกงานวิจัยอยู่ใน `docs/` ในรูปแบบไฟล์ Markdown

### เวิร์กโฟลว์และการกำกับดูแล

รีโปนี้ใช้เวิร์กโฟลว์แบบ issue-first ของ [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **ไม่มี issue ไม่มีงาน** การเปลี่ยนแปลงทุกอย่างเริ่มจาก issue ที่ติดตามได้ ป้ายกำกับ และไมล์สโตน
- **แบรนช์และ PR** ใช้แบรนช์ตามธรรมเนียม ใส่ `Closes #N` ในคำอธิบาย PR และผ่านการตรวจ **Issue & label gate** ที่จำเป็น
- **สัญญาของเอเจนต์** อ่าน [`AGENTS.md`](../AGENTS.md) ก่อนแก้ไข

สัญญาฉบับเต็ม: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md)
การตั้งค่าประหยัดโทเคน AI: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md)

### การตรวจสอบในเครื่อง

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### การมีส่วนร่วม

อ่าน [`CONTRIBUTING.md`](../CONTRIBUTING.md) ก่อนเปิด issue หรือ PR หากต้องการเพิ่มหรือปรับปรุงคำแปล ให้ทำตาม [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md)

---

<p align="center">
  <strong>เข้าร่วมชุมชนของเรา</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
