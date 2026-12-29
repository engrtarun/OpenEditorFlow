import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { canonicalVersion, parseTag } from "../../scripts/release-skill.mjs";

const ROOT = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const SKILLS_DIR = join(ROOT, "skills");
const SCRIPT = join(ROOT, "scripts", "release-skill.mjs");

const RELEASES = [
  { legacy: "v1", semver: "1.0.0", files: 2 },
  { legacy: "v2", semver: "2.0.0", files: 5 },
  { legacy: "v2.1", semver: "2.1.0", files: 6 },
  { legacy: "v2.2", semver: "2.2.0", files: 6 },
  { legacy: "v3.0.0", semver: "3.0.0", files: 12 },
  { legacy: "v3.0.1", semver: "3.0.1", files: 12 },
  { legacy: "v3.0.2", semver: "3.0.2", files: 14 },
  { legacy: "v3.0.3", semver: "3.0.3", files: 17 },
];

const DENY = [
  "accounts.db",
  "accounts.db-wal",
  "accounts.json",
  "accounts.txt",
  "_states/a1.json",
  "_profiles/a1/state.json",
  "_raw_exports/a1.json",
  "node_modules/playwright/index.js",
  "package-lock.json",
  "_speedrun_jobs.json",
  "tmp.lock",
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
  assert.deepEqual(directories, ["elevenlabs-free-transcribe", "meme-insert-pass"]);

  const index = readFileSync(join(SKILLS_DIR, "README.md"), "utf8");
  const dir = join(SKILLS_DIR, "elevenlabs-free-transcribe");
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  assert.equal(pkg.name, "@openeditorflow/skill-elevenlabs-free-transcribe");
  assert.equal(pkg.version, "3.0.3");
  assert.equal(pkg.private, true);
  assert.ok(pkg.description, "description");
  assert.ok(pkg.license, "license");
  assert.equal(pkg.repository.directory, "skills/elevenlabs-free-transcribe");
  assert.ok(existsSync(join(dir, "SKILL.md")), "SKILL.md");

  const changelog = readFileSync(join(dir, "CHANGELOG.md"), "utf8");
  assert.ok(changelog.includes("## [3.0.3]"), "changelog entry");
  assert.ok(index.includes("[`elevenlabs-free-transcribe`](elevenlabs-free-transcribe/SKILL.md)"), "index link");
  assert.ok(index.includes("`3.0.3`"), "index version");
  for (const release of RELEASES) {
    assert.ok(index.includes(`\`${release.semver}\``), `index lists ${release.semver}`);
    assert.ok(index.includes(release.legacy), `index lists legacy ${release.legacy}`);
  }

  for (const file of pkg.files) {
    assert.ok(existsSync(join(dir, file)), `missing declared file ${file}`);
  }

  const memeDir = join(SKILLS_DIR, "meme-insert-pass");
  const memePkg = JSON.parse(readFileSync(join(memeDir, "package.json"), "utf8"));
  assert.equal(memePkg.name, "@openeditorflow/skill-meme-insert-pass");
  assert.equal(memePkg.version, "1.0.0");
  assert.equal(memePkg.private, true);
  assert.ok(memePkg.description, "meme description");
  assert.equal(memePkg.license, "MIT");
  assert.equal(memePkg.repository.directory, "skills/meme-insert-pass");
  assert.ok(existsSync(join(memeDir, "SKILL.md")), "meme SKILL.md");
  assert.ok(readFileSync(join(memeDir, "CHANGELOG.md"), "utf8").includes("## [1.0.0]"), "meme changelog entry");
  assert.ok(index.includes("[`meme-insert-pass`](meme-insert-pass/SKILL.md)"), "index links meme-insert-pass");
  assert.ok(index.includes("`1.0.0`"), "index version");

  const rootReadme = readFileSync(join(ROOT, "README.md"), "utf8");
  for (const [name, version] of [["elevenlabs-free-transcribe", "3.0.3"], ["meme-insert-pass", "1.0.0"]]) {
    const link = `https://github.com/engrtarun/OpenEditorFlow/releases/tag/${name}%40v${version}`;
    for (const doc of [rootReadme, index]) {
      assert.ok(doc.includes(link), `missing per-skill release link ${link}`);
      assert.ok(doc.includes(`alt="${name} v${version}"`), `missing per-skill badge ${name}`);
    }
  }
  for (const file of memePkg.files) {
    assert.ok(existsSync(join(memeDir, file)), `missing declared file ${file}`);
  }
});

test("release script maps legacy tags to canonical semver", () => {
  assert.equal(canonicalVersion("v1"), "1.0.0");
  assert.equal(canonicalVersion("v2.2"), "2.2.0");
  assert.deepEqual(parseTag("elevenlabs-free-transcribe@v1.0.0"), {
    skill: "elevenlabs-free-transcribe",
    version: "1.0.0",
    originalVersion: "1.0.0",
  });
  assert.deepEqual(parseTag("elevenlabs-free-transcribe@v2.1"), {
    skill: "elevenlabs-free-transcribe",
    version: "2.1.0",
    originalVersion: "2.1",
  });
  assert.throws(() => parseTag("elevenlabs-free-transcribe-v1.0.0"), /Invalid tag/);
  assert.throws(() => parseTag("elevenlabs-free-transcribe@1.0.0"), /Invalid tag/);
});

test("latest release zip includes all skill files under one top-level folder", () => {
  const out = mkdtempSync(join(tmpdir(), "oes-skill-"));
  try {
    const result = runRelease(["--tag", "elevenlabs-free-transcribe@v3.0.3", "--out", out]);
    assert.equal(result.status, 0, result.stderr);
    const buffer = readFileSync(join(out, "elevenlabs-free-transcribe-v3.0.3.zip"));
    const names = zipEntryNames(buffer);
    assert.equal(names.length, RELEASES.at(-1).files);
    assert.ok(names.every((name) => name.startsWith("elevenlabs-free-transcribe/")));
    for (const expected of [
      "elevenlabs-free-transcribe/SKILL.md",
      "elevenlabs-free-transcribe/package.json",
      "elevenlabs-free-transcribe/CHANGELOG.md",
      "elevenlabs-free-transcribe/.gitignore",
      "elevenlabs-free-transcribe/scripts/setup_check.mjs",
      "elevenlabs-free-transcribe/references/manual-provisioning.md",
    ]) {
      assert.ok(names.includes(expected), `zip missing ${expected}`);
    }
    assert.ok(!names.some((name) => DENY.some((deny) => name.endsWith(`/${deny}`))));

    const dryRun = runRelease(["--tag", "elevenlabs-free-transcribe@v3.0.3", "--out", out, "--dry-run"]);
    assert.equal(dryRun.status, 0, dryRun.stderr);
    assert.match(dryRun.stdout, /Dry run: elevenlabs-free-transcribe@v3\.0\.3 is valid \(17 files\)/);

    const meme = runRelease(["--tag", "meme-insert-pass@v1.0.0", "--out", out]);
    assert.equal(meme.status, 0, meme.stderr);
    const memeNames = zipEntryNames(readFileSync(join(out, "meme-insert-pass-v1.0.0.zip")));
    assert.equal(memeNames.length, 6);
    assert.ok(memeNames.every((name) => name.startsWith("meme-insert-pass/")));
    for (const expected of [
      "meme-insert-pass/SKILL.md",
      "meme-insert-pass/package.json",
      "meme-insert-pass/CHANGELOG.md",
      "meme-insert-pass/scripts/apply_memes.mjs",
      "meme-insert-pass/scripts/audit_memes.mjs",
      "meme-insert-pass/references/cue-schema.json",
    ]) {
      assert.ok(memeNames.includes(expected), `meme zip missing ${expected}`);
    }
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("release script rejects mismatched tags and excludes credentials/runtime files", () => {
  const mismatch = runRelease(["--tag", "elevenlabs-free-transcribe@v9.9.9", "--dry-run"]);
  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stderr, /does not match/);

  const out = mkdtempSync(join(tmpdir(), "oes-deny-"));
  try {
    const skillDir = join(out, "skills", "deny-skill");
    mkdirSync(join(skillDir, "scripts"), { recursive: true });
    writeFileSync(join(skillDir, "package.json"), JSON.stringify({
      name: "@openeditorflow/skill-deny-skill",
      version: "1.0.0",
      description: "deny list test",
      license: "MIT",
      private: true,
      files: ["SKILL.md", ...DENY],
      repository: { directory: "skills/deny-skill" },
    }));
    writeFileSync(join(skillDir, "SKILL.md"), "---\nname: deny-skill\n---\n");
    writeFileSync(join(skillDir, "CHANGELOG.md"), "## [1.0.0] - 2026-12-29\n\nInitial.\n");
    for (const deny of DENY) {
      const target = join(skillDir, deny);
      mkdirSync(join(target, ".."), { recursive: true });
      writeFileSync(target, "SENSITIVE");
    }

    // Validate this temporary package with the real validator before testing the deny list.
    const script = readFileSync(SCRIPT, "utf8").replace(
      'const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");',
      `const ROOT = ${JSON.stringify(out)};`,
    );
    const copied = join(out, "release-skill.mjs");
    writeFileSync(copied, script, "utf8");
    const result = spawnSync(process.execPath, [copied, "--tag", "deny-skill@v1.0.0", "--out", join(out, "dist")], {
      encoding: "utf8",
      cwd: out,
    });
    assert.equal(result.status, 0, result.stderr);
    const names = zipEntryNames(readFileSync(join(out, "dist", "deny-skill-v1.0.0.zip")));
    assert.deepEqual(names, ["deny-skill/CHANGELOG.md", "deny-skill/package.json", "deny-skill/SKILL.md"]);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("repository docs no longer point at OpenMySet governance or .opencode/skill", () => {
  for (const relativePath of [
    "README.md",
    "AGENTS.md",
    "CONTRIBUTING.md",
    "docs/TRANSLATIONS.md",
    ".github/copilot-instructions.md",
  ]) {
    const content = readFileSync(join(ROOT, relativePath), "utf8");
    assert.ok(!content.includes(".opencode/skill"), `${relativePath} still references .opencode/skill`);
    assert.ok(!content.includes("\"no issue, no work\" gate"), `${relativePath} still references issue-first gate`);
  }
});
