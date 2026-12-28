import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SCRIPT = path.join(REPO_ROOT, 'scripts', 'check-readmes.mjs');
const ICONS = ['instagram', 'x', 'linkedin', 'youtube', 'whatsapp'];

function run(root) {
  const args = root ? [SCRIPT, '--root', root] : [SCRIPT];
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}` };
}

function bar(rel) {
  const hiHref = rel ? 'README.hi.md' : 'readme/README.hi.md';
  return [
    '<p align="center">',
    `  <a href="${rel}README.md">English</a> |`,
    `  <a href="${hiHref}">हिन्दी</a>`,
    '</p>',
  ].join('\n');
}

function footer(rel, heading) {
  return [
    '<p align="center">',
    `  <strong>${heading}</strong>&nbsp;`,
    ...ICONS.map(
      (icon) =>
        `  <a href="https://example.com/${icon}"><img src="${rel}.github/assets/icons/${icon}.svg" alt="" width="16" height="16"> ${icon}</a> |`,
    ),
    '</p>',
  ].join('\n');
}

function englishFixture() {
  const rel = '';
  return `${bar(rel)}
<p align="center">Editing skills, workflows, docs, and research in one place.</p>
<p align="center">
  <a href=".github/workflows/readme-lint.yml"><img alt="lint" src="https://img.shields.io/github/actions/workflow/status/owner/repo/readme-lint.yml?style=flat-square" /></a>
</p>

---

### What lives here

[Guide](docs/guide.md)

\`\`\`bash
npm test
\`\`\`

> [!TIP]
> Keep existing files.

### Community

${footer(rel, 'Join our community')}
`;
}

function hindiFixture() {
  const rel = '../';
  return `${bar(rel)}
<p align="center">संपादन कौशल, वर्कफ़्लो, दस्तावेज़ और शोध एक ही जगह।</p>
<p align="center">
  <a href="../.github/workflows/readme-lint.yml"><img alt="lint" src="https://img.shields.io/github/actions/workflow/status/owner/repo/readme-lint.yml?style=flat-square" /></a>
</p>

---

### यहाँ क्या है

[मार्गदर्शिका](../docs/guide.md)

\`\`\`bash
npm test
\`\`\`

> [!TIP]
> मौजूदा फ़ाइलें तब तक रखें जब तक ज़बरदस्ती न हो।

### समुदाय

${footer(rel, 'हमारे समुदाय से जुड़ें')}
`;
}

function makeFixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-lint-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, '.github/assets/icons'), { recursive: true });
  fs.mkdirSync(path.join(root, '.github/workflows'), { recursive: true });
  fs.mkdirSync(path.join(root, 'config'), { recursive: true });
  fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
  fs.mkdirSync(path.join(root, 'readme'), { recursive: true });
  for (const icon of ICONS) {
    fs.writeFileSync(path.join(root, `.github/assets/icons/${icon}.svg`), '<svg></svg>\n');
  }
  fs.writeFileSync(path.join(root, '.github/workflows/readme-lint.yml'), 'name: lint\n');
  fs.writeFileSync(path.join(root, 'docs/guide.md'), '# Guide\n');
  fs.writeFileSync(
    path.join(root, 'config/languages.json'),
    JSON.stringify({
      languages: [
        { code: 'en', file: 'README.md', label: 'English' },
        { code: 'hi', file: 'readme/README.hi.md', label: 'हिन्दी' },
      ],
    }),
  );
  fs.writeFileSync(path.join(root, 'README.md'), englishFixture(), 'utf8');
  fs.writeFileSync(path.join(root, 'readme/README.hi.md'), hindiFixture(), 'utf8');
  return root;
}

test('valid fixture passes with English at root and Hindi in readme/', (t) => {
  const root = makeFixture(t);
  const { status, output } = run(root);
  assert.equal(status, 0, output);
  assert.match(output, /PASS: 2 READMEs validated/);
});

test('swapped language bar order fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'readme/README.hi.md');
  const swapped = [
    '<p align="center">',
    '  <a href="README.hi.md">हिन्दी</a> |',
    '  <a href="../README.md">English</a>',
    '</p>',
  ].join('\n');
  fs.writeFileSync(file, hindiFixture().replace(bar('../'), swapped), 'utf8');
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /language bar (not found|mismatch)/);
});

test('wrong translation label fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'readme/README.hi.md');
  fs.writeFileSync(
    file,
    hindiFixture().replace('<a href="README.hi.md">हिन्दी</a>', '<a href="README.hi.md">Hindi</a>'),
    'utf8',
  );
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /language bar mismatch/);
});

test('root-style bar inside readme/ folder fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'readme/README.hi.md');
  fs.writeFileSync(file, hindiFixture().replace(bar('../'), bar('')), 'utf8');
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /language bar mismatch/);
});

test('missing translation file fails', (t) => {
  const root = makeFixture(t);
  fs.rmSync(path.join(root, 'readme/README.hi.md'));
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /readme\/README\.hi\.md: file missing/);
});

test('broken relative link fails', (t) => {
  const root = makeFixture(t);
  fs.appendFileSync(path.join(root, 'README.md'), '\n[broken](docs/missing.md)\n');
  fs.appendFileSync(path.join(root, 'readme/README.hi.md'), '\n[टूटा](../docs/missing.md)\n');
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /broken relative link: docs\/missing\.md/);
});

test('relative links must resolve to the same repo paths as English', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'readme/README.hi.md');
  fs.writeFileSync(
    file,
    hindiFixture().replace('[मार्गदर्शिका](../docs/guide.md)', '[मार्गदर्शिका](guide.md)'),
    'utf8',
  );
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /relative links differ from English/);
});

test('untranslated English footer fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'readme/README.hi.md');
  fs.writeFileSync(
    file,
    hindiFixture().replace('<strong>हमारे समुदाय से जुड़ें</strong>', '<strong>Join our community</strong>'),
    'utf8',
  );
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /untranslated English text/);
});

test('translations outside readme/ are rejected by config', (t) => {
  const root = makeFixture(t);
  const configFile = path.join(root, 'config/languages.json');
  const config = JSON.parse(fs.readFileSync(configFile, 'utf8'));
  config.languages[1].file = 'README.hi.md';
  fs.writeFileSync(configFile, JSON.stringify(config));
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /config: hi must live under readme\//);
});

test('repository READMEs pass', () => {
  const { status, output } = run();
  assert.equal(status, 0, output);
  assert.match(output, /PASS: \d+ READMEs validated/);
});
