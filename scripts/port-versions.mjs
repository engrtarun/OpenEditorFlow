#!/usr/bin/env node
// One-shot local importer: writes each historical elevenlabs-free-transcribe
// snapshot into skills/ and prints a shell-ready commit/tag sequence.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STAGING = "C:/Users/pocot/AppData/Local/Temp/opencode/eleven-release/staging";
const NOTES = "C:/Users/pocot/AppData/Local/Temp/opencode/eleven-release/notes";
const DEST = join(process.cwd(), "skills", "elevenlabs-free-transcribe");
const LICENSE = "MIT";
const VERSIONS = [
  ["v1", "1.0.0", "2026-12-25"],
  ["v2", "2.0.0", "2026-12-25"],
  ["v2.1", "2.1.0", "2026-12-25"],
  ["v2.2", "2.2.0", "2026-12-25"],
  ["v3.0.0", "3.0.0", "2026-12-25"],
  ["v3.0.1", "3.0.1", "2026-12-25"],
  ["v3.0.2", "3.0.2", "2026-12-25"],
  ["v3.0.3", "3.0.3", "2026-12-26"],
];

const description = readFileSync(
  join(STAGING, "v3.0.3", "elevenlabs-free-transcribe", "SKILL.md"),
  "utf8",
).match(/^description: (.*)$/m)[1];

function listFiles(dir, prefix = "") {
  const entries = [];
  for (const name of readdirSync(dir).sort((a, b) => a.localeCompare(b))) {
    if (name === ".DS_Store") continue;
    const full = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) entries.push(...listFiles(full, rel));
    else entries.push(rel);
  }
  return entries;
}

const only = process.argv[2];

for (const [label, semver, date] of VERSIONS) {
  if (only && only !== label) continue;
  rmSync(DEST, { recursive: true, force: true });
  mkdirSync(DEST, { recursive: true });
  cpSync(join(STAGING, label, "elevenlabs-free-transcribe"), DEST, { recursive: true });

  const skillPath = join(DEST, "SKILL.md");
  let skill = readFileSync(skillPath, "utf8");
  if (/^version:/m.test(skill)) {
    skill = skill.replace(/^version:.*$/m, `version: ${semver}`);
  } else {
    skill = skill.replace(/^(description:.*\n)(---)/m, `$1version: ${semver}\n$2`);
  }
  writeFileSync(skillPath, skill, "utf8");

  const changelogPath = join(DEST, "CHANGELOG.md");
  if (existsSync(changelogPath)) {
    let changelog = readFileSync(changelogPath, "utf8");
    changelog = changelog.replace(
      /^## v[^\s]+(.*)$/m,
      (_, rest) => `## [${semver}]${rest}`,
    );
    if (label !== `v${semver}`) {
      changelog = changelog.replace(
        new RegExp(`^## \\[${semver.replace(/\./g, "\\.")}\\]`),
        `## [${semver}] (legacy label: ${label})`,
      );
    }
    writeFileSync(changelogPath, changelog, "utf8");
  } else if (label === "v1") {
    writeFileSync(
      changelogPath,
      `## [1.0.0] (legacy label: v1) - ${date}\n\nInitial live-verified flow.\n`,
      "utf8",
    );
  }

  const files = listFiles(DEST);
  writeFileSync(join(DEST, "package.json"), JSON.stringify({
    name: "@openeditorflow/skill-elevenlabs-free-transcribe",
    version: semver,
    description,
    license: LICENSE,
    private: true,
    files,
    repository: {
      type: "git",
      url: "https://github.com/engrtarun/OpenEditorFlow.git",
      directory: "skills/elevenlabs-free-transcribe",
    },
  }, null, 2) + "\n", "utf8");

  const labelNote = label === `v${semver}` ? "" : ` (legacy label: ${label})`;
  console.log(
    `# ${label}${labelNote} -> ${files.length + 1} files\n` +
    `node scripts/release-skill.mjs --tag elevenlabs-free-transcribe@v${semver} --dry-run\n` +
    `git add -A skills/elevenlabs-free-transcribe\n` +
    `git commit -m "feat(skill): add elevenlabs-free-transcribe ${semver}${labelNote}" -m "Port ${label} snapshot with canonical semver metadata and release notes."\n` +
    `git tag elevenlabs-free-transcribe@v${semver}\n` +
    `git tag elevenlabs-free-transcribe-${label}\n` +
    `gh release create "elevenlabs-free-transcribe@v${semver}" --title "elevenlabs-free-transcribe@v${semver}${labelNote}" --notes-file "${NOTES}/${label}.md"\n`,
  );
}
