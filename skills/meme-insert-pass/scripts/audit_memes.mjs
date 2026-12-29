#!/usr/bin/env node
// Audit a folder of meme templates: duration, streams, black bars, silence, loudness, optional contact sheets.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const get = (flag, def) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def;
};
const has = (flag) => args.includes(flag);
const dir = resolve(get("--dir", "C:\\Users\\pocot\\Videos\\memes"));
const out = resolve(get("--out", join(process.cwd(), "meme_audit")));
const sheets = has("--sheets");

if (!existsSync(dir)) {
  console.error(`meme-audit: missing directory ${dir}`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: "utf8", windowsHide: true, maxBuffer: 16 * 1024 * 1024 });
  return r.error ? "" : (r.stdout || "") + (r.stderr || "");
}
function probe(file) {
  try {
    return JSON.parse(run("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", file]));
  } catch { return {}; }
}
function num(x) { const n = Number(x); return Number.isFinite(n) ? n : null; }

const files = readdirSync(dir, { withFileTypes: true })
  .filter((e) => e.isFile() && /\.(mp4|mov|mkv|webm|avi|m4v)$/i.test(e.name))
  .map((e) => e.name).sort();

const assets = [];
for (const name of files) {
  const file = join(dir, name);
  const info = probe(file);
  const video = (info.streams || []).find((s) => s.codec_type === "video");
  const audio = (info.streams || []).find((s) => s.codec_type === "audio");
  const duration = num(info.format?.duration) ?? num(video?.duration);
  const cropOut = run("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vf", "cropdetect=limit=24:round=2:reset=0", "-t", "5", "-f", "null", "-"]);
  const matches = [...cropOut.matchAll(/crop=(\d+:\d+:\d+:\d+)/g)].map((m) => m[1]);
  const crop = matches.length ? matches.sort((a, b) => b.split(":")[0] * b.split(":")[1] - a.split(":")[0] * a.split(":")[1])[0] : null;
  const silenceOut = run("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-40dB:d=0.15", "-f", "null", "-"]);
  const silences = [...silenceOut.matchAll(/silence_(start|end): ([\d.]+)/g)].map((m) => ({ [m[1]]: num(m[2]) }));
  const loudOut = run("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"]);
  const tail = loudOut.slice(-4000);
  const iLufs = tail.match(/I:\s*(-?[\d.]+) LUFS/);
  const peak = tail.match(/Peak:\s*(-?[\d.]+) dBFS/);
  let sheet = null;
  if (sheets && video) {
    sheet = join(out, `${name.replace(/\.[^.]+$/, "")}_frames.jpg`);
    run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", file, "-vf", "fps=4,scale=320:-2,tile=4x4", "-frames:v", "1", sheet]);
    if (!existsSync(sheet)) sheet = null;
  }
  const flags = [];
  if (!video) flags.push("NO_VIDEO");
  if (!audio) flags.push("NO_AUDIO");
  if (duration != null && duration > 3.0) flags.push("LONG_TRIM_REQUIRED");
  if (crop && video && !(crop.startsWith(`${video.width}:${video.height}:0:0`))) flags.push("BLACK_BARS");
  if (video && video.width && video.height && Math.abs(video.width / video.height - 16 / 9) > 0.02) flags.push("NON_16_9");
  assets.push({
    file: name, path: file, duration,
    width: num(video?.width), height: num(video?.height),
    fps: video?.avg_frame_rate ?? null,
    videoCodec: video?.codec_name ?? null, audioCodec: audio?.codec_name ?? null,
    sampleRate: num(audio?.sample_rate), channels: num(audio?.channels),
    cropdetect: crop, silences,
    integratedLufs: iLufs ? num(iLufs[1]) : null,
    truePeakDbfs: peak ? num(peak[1]) : null,
    sheet, flags, rights: "UNKNOWN - user review required",
  });
  console.log(`${name}: ${duration ?? "?"}s ${assets.at(-1).width ?? "?"}x${assets.at(-1).height ?? "?"} [${flags.join(",") || "clean"}]`);
}

writeFileSync(join(out, "meme_assets.json"), JSON.stringify({ dir, generated: new Date().toISOString(), assets }, null, 2));
const rows = assets.map((a) => `| \`${a.file}\` | ${a.duration ?? "?"}s | ${a.width ?? "?"}x${a.height ?? "?"} | ${a.fps ?? "?"} | ${a.audioCodec ?? "none"} | ${a.cropdetect ?? "none"} | ${a.integratedLufs ?? "n/a"} LUFS | ${a.flags.join(", ") || "clean"} | UNKNOWN |`);
writeFileSync(join(out, "MEME_AUDIT.md"), [
  "# Meme Template Audit", "", `- Source: \`${dir}\` (read-only)`, `- Templates: ${assets.length}`, "",
  "| File | Dur | Size | FPS | Audio | cropdetect | Loudness | Flags | Rights |",
  "| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |",
  ...rows, "",
  "Contact sheets are sampled at 4 fps. Inspect before choosing `in`/`out`.",
  "Every template has UNKNOWN rights; filenames claiming 'no copyright' are not proof.", "",
].join("\n"));
console.log(`Audit complete: ${assets.length} templates -> ${out}`);


