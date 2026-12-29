#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = join(ROOT, "skills");
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const TAG = /^([a-z0-9][a-z0-9-]*)@v((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)$/;
const SKILL_NAME = /^[a-z0-9][a-z0-9-]*$/;
const LEGACY_VERSIONS = new Map([
  ["1", "1.0.0"],
  ["2", "2.0.0"],
  ["2.1", "2.1.0"],
  ["2.2", "2.2.0"],
  ["3", "3.0.0"],
  ["3.0", "3.0.0"],
]);
const BLOCKED_NAMES = new Set([".DS_Store", "accounts.json", "accounts.txt", "_speedrun_jobs.json"]);
const BLOCKED_PREFIXES = ["accounts.db", "_states", "_profiles", "_raw_exports", "_speedtest_work"];
const BLOCKED_SUFFIXES = ["-lock.json", ".tmp", ".lock", ".log"];

function isBlockedPath(name) {
  const base = name.split(/[\\/]/).pop();
  if (BLOCKED_NAMES.has(base)) return true;
  if (base === "node_modules" || base === "package-lock.json" || base === "yarn.lock" || base === "pnpm-lock.yaml") return true;
  if (BLOCKED_PREFIXES.some((prefix) => base === prefix || base.startsWith(prefix))) return true;
  return BLOCKED_SUFFIXES.some((suffix) => base.endsWith(suffix));
}

export function canonicalVersion(version) {
  const raw = String(version ?? "").replace(/^v/, "");
  return LEGACY_VERSIONS.get(raw) ?? raw;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
  const time =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    (Math.floor(date.getSeconds() / 2) & 0x1f);
  const day =
    (((Math.max(date.getFullYear(), 1980) - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { time, day };
}

const LEGACY_TAG = /^([a-z0-9][a-z0-9-]*)@v(1|2|2\.1|2\.2)$/;

export function parseTag(tag) {
  const raw = String(tag ?? "");
  const match = TAG.exec(raw);
  if (match) return { skill: match[1], version: match[2], originalVersion: match[2] };
  const legacy = LEGACY_TAG.exec(raw);
  if (legacy) {
    return { skill: legacy[1], version: canonicalVersion(legacy[2]), originalVersion: legacy[2] };
  }
  throw new Error(`Invalid tag "${tag}". Expected <skill-name>@v<semver> (or legacy @v1/@v2/@v2.1/@v2.2), for example elevenlabs-free-transcribe@v3.0.3.`);
}

export function validateSkill(skill, version) {
  if (!SKILL_NAME.test(String(skill ?? ""))) throw new Error(`Invalid skill name "${skill}".`);
  const dir = join(SKILLS_DIR, skill);
  if (!existsSync(dir) || !statSync(dir).isDirectory()) {
    throw new Error(`Unknown skill "${skill}". Expected directory skills/${skill}.`);
  }

  const pkgPath = join(dir, "package.json");
  if (!existsSync(pkgPath)) throw new Error(`Missing skills/${skill}/package.json.`);
  let pkg;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  } catch (error) {
    throw new Error(`Invalid JSON in skills/${skill}/package.json: ${error.message}`);
  }

  if (!SEMVER.test(String(pkg.version ?? ""))) {
    throw new Error(`skills/${skill}/package.json has invalid semver version "${pkg.version}".`);
  }
  if (version && pkg.version !== version) {
    throw new Error(`Tag version ${version} does not match skills/${skill}/package.json version ${pkg.version}.`);
  }
  const expectedName = `@openeditorflow/skill-${skill}`;
  if (pkg.name !== expectedName) {
    throw new Error(`skills/${skill}/package.json name must be "${expectedName}".`);
  }
  if (!pkg.description) throw new Error(`skills/${skill}/package.json needs a description.`);
  if (!pkg.license) throw new Error(`skills/${skill}/package.json needs a license.`);
  if (!existsSync(join(dir, "SKILL.md"))) throw new Error(`Missing skills/${skill}/SKILL.md.`);

  const changelogPath = join(dir, "CHANGELOG.md");
  if (!existsSync(changelogPath)) throw new Error(`Missing skills/${skill}/CHANGELOG.md.`);
  const escapedVersion = pkg.version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const heading = new RegExp(`^##\\s+(?:\\[?${escapedVersion}\\]?|v[^\\s]+(?:\\.\\d+)*)(?:\\s+\\(legacy label: v[^)]*\\))?(?:\\s+[—-]\\s+\\d{4}-\\d{2}-\\d{2})?\\s*$`, "m");
  if (!heading.test(readFileSync(changelogPath, "utf8"))) {
    throw new Error(`skills/${skill}/CHANGELOG.md has no section for version ${pkg.version}.`);
  }

  if (Array.isArray(pkg.files)) {
    for (const entry of pkg.files) {
      if (!existsSync(join(dir, entry))) {
        throw new Error(`skills/${skill}/package.json lists missing file "${entry}".`);
      }
    }
  }

  return { skill, version: pkg.version, dir, pkg };
}

function collectFiles(skillDir, rootName, current = skillDir) {
  const entries = [];
  const children = readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const child of children) {
    if (isBlockedPath(child.name)) continue;
    const fullPath = join(current, child.name);
    if (child.isDirectory()) {
      entries.push(...collectFiles(skillDir, rootName, fullPath));
    } else if (child.isFile()) {
      const relPath = relative(skillDir, fullPath).split(sep).join("/");
      entries.push({ name: `${rootName}/${relPath}`, data: readFileSync(fullPath) });
    }
  }
  return entries;
}

export function buildZip(entries) {
  const chunks = [];
  const central = [];
  const { time, day } = dosDateTime();
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuffer = Buffer.from(name, "utf8");
    const crc = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(day, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuffer.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBuffer, data);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(0, 10);
    entry.writeUInt16LE(time, 12);
    entry.writeUInt16LE(day, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(nameBuffer.length, 28);
    entry.writeUInt16LE(0, 30);
    entry.writeUInt16LE(0, 32);
    entry.writeUInt16LE(0, 34);
    entry.writeUInt16LE(0, 36);
    entry.writeUInt32LE(0, 38);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, nameBuffer);

    offset += local.length + nameBuffer.length + data.length;
  }

  const centralSize = central.reduce((sum, chunk) => sum + chunk.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...chunks, ...central, end]);
}

export function parseArgs(argv) {
  let tag;
  let skill;
  let out = join(ROOT, "dist");
  let dryRun = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--help" || arg === "-h") {
      return { help: true };
    } else if (arg === "--tag" || arg === "--skill" || arg === "--out") {
      const value = argv[++i];
      if (!value || value.startsWith("--")) throw new Error(`Missing value for ${arg}.`);
      if (arg === "--tag") tag = value;
      else if (arg === "--skill") skill = value;
      else out = resolve(process.cwd(), value);
    } else {
      throw new Error(`Unknown argument "${arg}".`);
    }
  }

  if (!tag && !skill) throw new Error("Provide --tag <skill>@v<version> or --skill <name>. Use --help for usage.");
  if (tag && skill) throw new Error("Use either --tag or --skill, not both.");
  return { tag, skill, out, dryRun };
}

function usage() {
  return `Usage:
  node scripts/release-skill.mjs --tag <skill>@v<semver> [--out dist] [--dry-run]
  node scripts/release-skill.mjs --skill <name> [--out dist] [--dry-run]

Validates the skill package.json, SKILL.md, declared files, and CHANGELOG entry,
then builds dist/<skill>-v<version>.zip for a GitHub Release.
Legacy tags @v1/@v2/@v2.1/@v2.2 map to canonical 1.0.0/2.0.0/2.1.0/2.2.0.
Credentials and runtime files (accounts.*, _states/, _profiles/, _raw_exports/,
node_modules/, lock/tmp files) are never included in the archive.`;
}

export function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  if (options.help) {
    console.log(usage());
    return 0;
  }

  let skill = options.skill;
  let version;
  if (options.tag) ({ skill, version } = parseTag(options.tag));

  const validation = validateSkill(skill, version);
  const entries = collectFiles(validation.dir, validation.skill);
  const archiveName = `${validation.skill}-v${validation.version}.zip`;
  const archivePath = join(options.out, archiveName);

  if (options.dryRun) {
    console.log(
      `Dry run: ${validation.skill}@v${validation.version} is valid (${entries.length} files). Archive would be ${archivePath}.`,
    );
    return 0;
  }

  const zip = buildZip(entries);
  mkdirSync(options.out, { recursive: true });
  writeFileSync(archivePath, zip);
  console.log(`Built ${archivePath} (${entries.length} files, ${zip.length} bytes) for ${validation.skill}@v${validation.version}.`);
  return 0;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(`release-skill: ${error.message}`);
    process.exitCode = 1;
  }
}
