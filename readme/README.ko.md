<p align="center">
  <a href="https://github.com/engrtarun/OpenEditorFlow">
    <picture>
      <source srcset="../.github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset="../.github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src="../.github/assets/logo-light.png" alt="OpenEditorFlow logo" width="640">
    </picture>
  </a>
</p>
<p align="center">편집 스킬, 워크플로, 문서, 리서치를 한곳에서.</p>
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

### 이곳에 있는 것

| 경로 | 용도 |
| --- | --- |
| [`skills/`](../skills/README.md) | 버전이 지정된 편집 및 저장소 워크플로 스킬입니다. 각 폴더에는 `SKILL.md`, `package.json`, `CHANGELOG.md`가 있습니다. |
| [`docs/`](../docs/) | 워크플로, 가이드, 번역 안내. |
| [`readme/`](../readme/README.hi.md) | 22개 언어의 README 번역이며, 영어는 루트에 있습니다. |

### 편집 스킬

버전이 지정된 스킬은 `skills/<skill-name>/`에 있으며 `SKILL.md`, `package.json`, `CHANGELOG.md`를 포함합니다. 참고 자료는 스킬 옆의 `references/`에 있습니다.

> [!TIP]
> 모든 스킬에는 자체 버전, 변경 로그, 릴리스 태그가 있습니다. 설치 단계와 현재 버전 표는 [`skills/README.md`](../skills/README.md)를 참고하세요.

워크플로, 가이드, 리서치 노트는 Markdown 파일로 `docs/`에 둡니다.

### 워크플로 및 거버넌스

이 저장소는 [OpenMySet](https://github.com/engrtarun/OpenMySet)의 이슈 우선 워크플로를 따릅니다:

- **이슈 없으면 작업 없음.** 모든 변경은 추적된 이슈, 라벨, 마일스톤에서 시작합니다.
- **브랜치와 PR.** 관례적인 브랜치를 사용하고, PR 설명에 `Closes #N`을 포함하며, 필수 **Issue & label gate** 검사를 통과하세요.
- **에이전트 계약.** 편집하기 전에 [`AGENTS.md`](../AGENTS.md)를 읽으세요.

전체 계약: [`docs/GITHUB_ISSUES_WORKFLOW.md`](../docs/GITHUB_ISSUES_WORKFLOW.md).
AI 토큰 절약 설정: [`docs/AI_USAGE_OPTIMIZATION.md`](../docs/AI_USAGE_OPTIMIZATION.md).

### 로컬 검사

```bash
npm run check
npm test
node scripts/check-readmes.mjs
node scripts/release-skill.mjs --tag github-issues@v1.0.0 --dry-run
```

### 기여

이슈나 PR을 열기 전에 [`CONTRIBUTING.md`](../CONTRIBUTING.md)를 읽으세요. 번역 추가·개선은 [`docs/TRANSLATIONS.md`](../docs/TRANSLATIONS.md)를 따르세요.

---

<p align="center">
  <strong>커뮤니티에 참여하세요</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src="../.github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src="../.github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src="../.github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src="../.github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src="../.github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
