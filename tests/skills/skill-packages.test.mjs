import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseTag } from "../../scripts/release-skill.mjs";

const ROOT = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const SKILLS_DIR = join(ROOT, "skills");
const SCRIPT = join(ROOT, "scripts", "release-skill.mjs");
const SKILLS = [
  "ai-usage-stack",
  "caveman",
  "commit-message-storyteller",
  "conventional-branch",
  "github-issues",
  "ponytail",
];

function runRelease(args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
}

function zipEntryNames(buffer) {
  const names = [];
  let offset = 0;
  while (offset + 30 <= buffer.length && buffer.readUInt32LE(offset) === 0x04034b50) {
    const size = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    names.push(buffer.subarray(offset + 30, offset + 30 + nameLength).toString("utf8"));
    offset += 30 + nameLength + extraLength + size;
  }
  return names;
}

test("every skill has versioned package metadata, changelog, and SKILL.md", () => {
  assert.equal(existsSync(join(ROOT, ".opencode", "skill")), false);

  const directories = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(directories, SKILLS);

  const index = readFileSync(join(SKILLS_DIR, "README.md"), "utf8");
  for (const skill of SKILLS) {
    const dir = join(SKILLS_DIR, skill);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.name, `@openeditorflow/skill-${skill}`);
    assert.equal(pkg.version, "1.0.0");
    assert.equal(pkg.private, true);
    assert.ok(pkg.description, `${skill}: description`);
    assert.ok(pkg.license, `${skill}: license`);
    assert.equal(pkg.repository.directory, `skills/${skill}`);
    assert.ok(existsSync(join(dir, "SKILL.md")), `${skill}: SKILL.md`);

    const changelog = readFileSync(join(dir, "CHANGELOG.md"), "utf8");
    assert.ok(changelog.includes(`## [${pkg.version}]`), `${skill}: changelog entry`);
    assert.ok(index.includes(`[\`${skill}\`](${skill}/SKILL.md)`), `${skill}: index link`);
    assert.ok(index.includes(`\`${pkg.version}\``), `${skill}: index version`);

    for (const file of pkg.files) {
      assert.ok(existsSync(join(dir, file)), `${skill}: missing declared file ${file}`);
    }
  }
});

test("github-issues package includes all references and all files in its release zip", () => {
  const refs = readdirSync(join(SKILLS_DIR, "github-issues", "references"))
    .filter((name) => name.endsWith(".md"))
    .sort();
  assert.equal(refs.length, 10);

  const out = mkdtempSync(join(tmpdir(), "oes-skill-"));
  try {
    const result = runRelease(["--tag", "github-issues@v1.0.0", "--out", out]);
    assert.equal(result.status, 0, result.stderr);
    const buffer = readFileSync(join(out, "github-issues-v1.0.0.zip"));
    const names = zipEntryNames(buffer);

    assert.equal(names.length, 15);
    assert.ok(names.every((name) => name.startsWith("github-issues/")));
    for (const expected of [
      "github-issues/SKILL.md",
      "github-issues/package.json",
      "github-issues/CHANGELOG.md",
      "github-issues/ATTRIBUTION.md",
      "github-issues/LICENSE",
      ...refs.map((ref) => `github-issues/references/${ref}`),
    ]) {
      assert.ok(names.includes(expected), `zip missing ${expected}`);
    }
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("release script supports dry-run and rejects mismatched or malformed tags", () => {
  const out = mkdtempSync(join(tmpdir(), "oes-dry-"));
  try {
    const dryRun = runRelease(["--tag", "github-issues@v1.0.0", "--out", out, "--dry-run"]);
    assert.equal(dryRun.status, 0, dryRun.stderr);
    assert.match(dryRun.stdout, /Dry run: github-issues@v1\.0\.0 is valid \(15 files\)/);
    assert.equal(existsSync(join(out, "github-issues-v1.0.0.zip")), false);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }

  const mismatch = runRelease(["--tag", "github-issues@v9.9.9", "--dry-run"]);
  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stderr, /does not match/);

  assert.deepEqual(parseTag("github-issues@v1.0.0"), { skill: "github-issues", version: "1.0.0" });
  assert.throws(() => parseTag("github-issues-v1.0.0"), /Invalid tag/);
  assert.throws(() => parseTag("github-issues@1.0.0"), /Invalid tag/);
});

test("repository docs no longer point at .opencode/skill", () => {
  for (const relativePath of [
    "README.md",
    "AGENTS.md",
    "CONTRIBUTING.md",
    "docs/GITHUB_ISSUES_WORKFLOW.md",
    "docs/AI_USAGE_OPTIMIZATION.md",
    ".github/copilot-instructions.md",
  ]) {
    const content = readFileSync(join(ROOT, relativePath), "utf8");
    assert.ok(!content.includes(".opencode/skill"), `${relativePath} still references .opencode/skill`);
  }
});
