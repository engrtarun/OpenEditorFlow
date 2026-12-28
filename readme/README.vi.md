<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">Kỹ năng biên tập, quy trình làm việc, tài liệu và nghiên cứu ở cùng một nơi.</p>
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

### Có gì ở đây

| Đường dẫn | Mục đích |
| --- | --- |
| [`skills/`](../skills/README.md) | Kỹ năng biên tập và quy trình làm việc của kho mã có phiên bản. Mỗi thư mục có `SKILL.md`, `package.json` và `CHANGELOG.md`. |
| [`docs/`](../docs/) | Quy trình làm việc, hướng dẫn và ghi chú dịch thuật. |
| [`readme/`](../readme/README.hi.md) | Bản dịch README bằng 22 ngôn ngữ; bản tiếng Anh nằm ở thư mục gốc. |

### Kỹ năng biên tập

Các kỹ năng có phiên bản nằm trong `skills/<skill-name>/` cùng `SKILL.md`, `package.json` và `CHANGELOG.md`. Tài liệu tham khảo nằm cạnh kỹ năng trong `references/`.

> [!TIP]
> Mỗi kỹ năng có phiên bản, nhật ký thay đổi và thẻ phát hành riêng. Xem [`skills/README.md`](../skills/README.md) để biết các bước cài đặt và bảng phiên bản hiện tại.

Quy trình làm việc, hướng dẫn và ghi chú nghiên cứu nằm trong `docs/` dưới dạng tệp Markdown.

### Quy trình làm việc và quản trị

Kho mã này theo quy trình ưu tiên issue của [OpenMySet](https://github.com/engrtarun/OpenMySet):

- **Không có issue, không làm việc.** Mọi thay đổi bắt đầu bằng một issue được theo dõi, nhãn và cột mốc.
- **Nhánh và PR.** Dùng nhánh theo quy ước, ghi `Closes #N` trong mô tả PR và vượt qua kiểm tra bắt buộc **Issue & label gate**.
- **Giao kèo tác nhân.** Đọc [`AGENTS.md`](../AGENTS.md) trước khi chỉnh sửa.

Giao kèo đầy đủ: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
Thiết lập tiết kiệm token AI: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### Kiểm tra cục bộ

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### Đóng góp

Đọc [`CONTRIBUTING.md`](../CONTRIBUTING.md) trước khi mở issue hoặc PR. Để thêm hoặc cải thiện bản dịch, hãy làm theo [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md).

---

<p align="center">
  <strong>Tham gia cộng đồng của chúng tôi</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
