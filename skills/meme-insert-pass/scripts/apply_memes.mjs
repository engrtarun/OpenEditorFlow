#!/usr/bin/env node
// Validate meme cues, conform + render segments, concat, and write cue sheet + QC report.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

const MAX_MEME_SEC = 3.0;
const DEFAULT_GAIN = { full: -16.5, pip: -16.5, sfx: -18.0, aroll: -14.5 };
const DEFAULT_TP = { full: -4.0, pip: -4.0, sfx: -6.0, aroll: -2.0 };
const FPS_RE = /^(\d+)(?:\/(\d+))?$/;

export function aspectFilter(w, h, fit = "cover") {
  if (fit === "fit") {
    return `[0:v]split=2[bg][fg];` +
      `[bg]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},gblur=sigma=20[b];` +
      `[fg]scale=${w}:${h}:force_original_aspect_ratio=decrease[f];` +
      `[b][f]overlay=(W-w)/2:(H-h)/2,setsar=1[v]`;
  }
  return `[0:v]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1[v]`;
}

export function cueDuration(cue) {
  if (Array.isArray(cue.segments) && cue.segments.length) {
    return cue.segments.reduce((sum, [a, b]) => sum + (b - a), 0);
  }
  return cue.out - cue.in;
}

export function validateCues(cues, protectedRanges = [], maxDur = MAX_MEME_SEC, checkFiles = true) {
  const errors = [];
  if (!Array.isArray(cues) || cues.length === 0) return ["No cues provided"];
  for (let i = 0; i < cues.length; i++) {
    const c = cues[i];
    const tag = c.id || `cue#${i}`;
    if (!c.file) errors.push(`${tag}: missing file`);
    else if (checkFiles && !existsSync(c.file)) errors.push(`${tag}: source missing ${c.file}`);
    if (!["full", "pip", "sfx"].includes(c.mode || "full")) errors.push(`${tag}: invalid mode ${c.mode}`);
    if (!(Number(c.at) >= 0)) errors.push(`${tag}: invalid at ${c.at}`);
    const segs = Array.isArray(c.segments) && c.segments.length
      ? c.segments : [[c.in, c.out]];
    for (const [a, b] of segs) {
      if (!(Number(a) >= 0) || !(Number(b) > a)) errors.push(`${tag}: invalid segment [${a}, ${b}]`);
    }
    const dur = cueDuration(c);
    if (!(dur > 0)) errors.push(`${tag}: zero duration`);
    else if (dur > maxDur) errors.push(`${tag}: duration ${dur.toFixed(3)}s exceeds ${maxDur}s`);
    if (i > 0) {
      const prev = cues[i - 1];
      if (Number(c.at) < Number(prev.at)) errors.push(`${tag}: out of chronological order`);
      else if (Number(c.at) < Number(prev.at) + cueDuration(prev)) errors.push(`${tag}: overlaps ${prev.id || `cue#${i - 1}`}`);
    }
    for (const p of protectedRanges) {
      if (Number(c.at) < Number(p.end) && Number(c.at) + dur > Number(p.start)) {
        errors.push(`${tag}: hits protected zone ${p.start}-${p.end} (${p.reason || "protected"})`);
      }
    }
  }
  return errors;
}

export function buildBreakpoints(videoDuration, cues, gap = 0.067) {
  const chunks = [];
  let cursor = 0;
  for (const c of cues) {
    const at = Number(c.at);
    const dur = cueDuration(c);
    if (at > cursor) chunks.push({ type: "aroll", start: cursor, end: at });
    chunks.push({ type: "meme", cue: c, start: at, end: at + dur });
    cursor = at + dur + (c.mode === "sfx" ? 0 : gap);
  }
  if (cursor < videoDuration) chunks.push({ type: "aroll", start: cursor, end: videoDuration });
  return chunks;
}

function run(cmd, argv, allowFail = false) {
  const r = spawnSync(cmd, argv, { encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  if (!allowFail && (r.error || r.status !== 0)) {
    throw new Error(`${cmd} failed (${r.status}): ${(r.stderr || r.error?.message || "").slice(-1200)}`);
  }
  return (r.stdout || "") + (r.stderr || "");
}
function probe(file) {
  return JSON.parse(run("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", file]));
}
function streamOf(info, type) { return (info.streams || []).find((s) => s.codec_type === type); }
function fpsOf(info) {
  const s = streamOf(info, "video");
  const m = FPS_RE.exec(String(s?.avg_frame_rate || "30/1"));
  if (!m) return "30";
  return m[2] ? `${Number(m[1]) / Number(m[2])}` : m[1];
}
function fmt(n) { return Number(n).toFixed(3); }

function segmentArgs(file, segs) {
  const argv = [];
  for (const [a, b] of segs) argv.push("-ss", fmt(a), "-t", fmt(b - a), "-i", file);
  return argv;
}
function segmentFilter(segs, w, h, fit, crop) {
  const pre = crop ? `crop=${crop},` : "";
  const one = `[${segs.length - 1}:v]${pre}scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1[v]`;
  // Simpler and reliable: concat trims first, then apply framing once.
  const inputs = segs.map((_, i) => `[${i}:v][${i}:a]`).join("");
  const concat = segs.length > 1 ? `${inputs}concat=n=${segs.length}:v=1:a=1[cv][ca];[cv]` : `[0:v]`;
  const video = `${concat}${pre}scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1[v]`;
  const audio = segs.length > 1 ? "" : "";
  return { video, audio, needsConcat: segs.length > 1 };
}

function renderAroll(spec, main, cfg, out) {
  const { width: w, height: h, fps, sr, ch } = cfg;
  const dur = spec.end - spec.start;
  const lufs = cfg.defaults.arollLufs ?? DEFAULT_GAIN.aroll;
  const tp = cfg.defaults.arollTp ?? DEFAULT_TP.aroll;
  const vf = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1,fps=${fps}`;
  const af = `loudnorm=I=${lufs}:TP=${tp}:LRA=11:linear=true,aresample=${sr},aformat=channel_layouts=stereo,apad=pad_dur=${fmt(dur)},atrim=0:${fmt(dur)}`;
  run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", fmt(spec.start), "-t", fmt(dur),
    "-i", main, "-vf", vf, "-af", af, "-r", String(fps), "-c:v", "libx264", "-preset", "veryfast",
    "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", String(sr),
    "-ac", "2", "-movflags", "+faststart", out]);
}

function renderMeme(spec, main, cfg, out, tmpDir) {
  const { width: w, height: h, fps, sr, ch } = cfg;
  const c = spec.cue;
  const mode = c.mode || "full";
  const segs = Array.isArray(c.segments) && c.segments.length ? c.segments : [[c.in, c.out]];
  const dur = cueDuration(c);
  const gainDb = Number(c.gainDb || 0);
  const lufs = (c.targetLufs ?? cfg.defaults?.[`${mode}Lufs`] ?? DEFAULT_GAIN[mode]) + gainDb;
  const tp = c.truePeak ?? cfg.defaults?.[`${mode}Distortion`] ?? DEFAULT_TP[mode];
  const pre = c.crop ? `crop=${c.crop},` : "";
  const fit = c.fit || "cover";
  const frame = (src) => `${src}${pre}` + (fit === "fit"
    ? `split=2[bg][fg];[bg]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},gblur=sigma=20[b];[fg]scale=${w}:${h}:force_original_aspect_ratio=decrease[f];[b][f]overlay=(W-w)/2:(H-h)/2`
    : `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`) + `,setsar=1,fps=${fps}`;

  if (mode === "sfx") {
    // Hold A-roll video; layer meme audio on top of ducked A-roll audio.
    const sfx = join(tmpDir, `sfx_${c.id || spec.start}.m4a`);
    run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...segmentArgs(c.file, segs),
      "-vn", "-af", `loudnorm=I=${lufs}:TP=${tp}:LRA=7:linear=true,aresample=${sr},aformat=channel_layouts=stereo`,
      "-c:a", "aac", "-b:a", "192k", "-ar", String(sr), "-ac", "2", sfx]);
    const vf = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1,fps=${fps}`;
    const af = `[0:a]loudnorm=I=${DEFAULT_GAIN.aroll}:TP=${DEFAULT_TP.aroll}:LRA=11,volume=-3dB[a];` +
      `[1:a]volume=${gainDb}dB[s];[a][s]amix=inputs=2:duration=first:normalize=0,aresample=${sr},aformat=channel_layouts=stereo[aout]`;
    run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", fmt(spec.start), "-t", fmt(dur),
      "-i", main, "-i", sfx, "-filter_complex", af, "-map", "0:v", "-map", "[aout]", "-vf", vf,
      "-r", String(fps), "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
      "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", String(sr), "-ac", "2",
      "-movflags", "+faststart", out]);
    return;
  }

  if (mode === "pip") {
    // Held blurred A-roll frame behind 68% centered meme + white border.
    const still = join(tmpDir, `still_${c.id || spec.start}.jpg`);
    run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", fmt(spec.start), "-i", main,
      "-frames:v", "1", "-vf", `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`, still]);
    const pw = Math.round(w * 0.68);
    const v = `[1:v]${pre}scale=${pw}:-2:flags=lanczos,pad=iw+8:ih+8:4:4:white[fg];` +
      `[0:v]scale=${w}:${h},gblur=sigma=24[bg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1,fps=${fps}[v]`;
    const a = `[1:a]loudnorm=I=${lufs}:TP=${tp}:LRA=7:linear=true,aresample=${sr},aformat=channel_layouts=stereo,apad=pad_dur=${fmt(dur)},atrim=0:${fmt(dur)}[aout]`;
    run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-loop", "1", "-framerate", String(fps), "-i", still,
      ...segmentArgs(c.file, segs), "-filter_complex", `${v};${a}`, "-map", "[v]", "-map", "[aout]",
      "-t", fmt(dur), "-r", String(fps), "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
      "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", String(sr), "-ac", "2",
      "-movflags", "+faststart", out]);
    return;
  }

  // Default: full-screen video + audio, hard cut, zero animation.
  const inputs = segmentArgs(c.file, segs);
  const fc = segs.length > 1
    ? `${segs.map((_, i) => `[${i}:v][${i}:a]`).join("")}concat=n=${segs.length}:v=1:a=1[cv][ca];` +
      `[cv]${pre}` + (fit === "fit"
        ? `split=2[bg][fg];[bg]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},gblur=sigma=20[b];[fg]scale=${w}:${h}:force_original_aspect_ratio=decrease[f];[b][f]overlay=(W-w)/2:(H-h)/2`
        : `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`) +
      `,setsar=1,fps=${fps}[v];` +
      `[ca]loudnorm=I=${lufs}:TP=${tp}:LRA=7:linear=true,aresample=${sr},aformat=channel_layouts=stereo,apad=pad_dur=${fmt(dur)},atrim=0:${fmt(dur)}[aout]`
    : `[0:v]${pre}` + (fit === "fit"
        ? `split=2[bg][fg];[bg]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},gblur=sigma=20[b];[fg]scale=${w}:${h}:force_original_aspect_ratio=decrease[f];[b][f]overlay=(W-w)/2:(H-h)/2`
        : `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`) +
      `,setsar=1,fps=${fps}[v];` +
      `[0:a]loudnorm=I=${lufs}:TP=${tp}:LRA=7:linear=true,aresample=${sr},aformat=channel_layouts=stereo,apad=pad_dur=${fmt(dur)},atrim=0:${fmt(dur)}[aout]`;
  run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...inputs,
    "-filter_complex", fc, "-map", "[v]", "-map", "[aout]", "-t", fmt(dur),
    "-r", String(fps), "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", String(sr), "-ac", "2",
    "-movflags", "+faststart", out]);
}

function concatChunks(paths, output, duration) {
  const list = join(dirname(output), "_meme_concat.txt");
  writeFileSync(list, paths.map((p) => `file '${p.replace(/\\/g, "/").replace(/'/g, "'\\''")}'`).join("\n"));
  run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-safe", "0", "-f", "concat", "-i", list,
    "-c", "copy", "-t", fmt(duration), "-movflags", "+faststart", output]);
}

function writeReports(cfg, chunks, out, mainInfo, outInfo) {
  const dir = dirname(out);
  const rows = chunks.filter((x) => x.type === "meme").map((x, i) => {
    const c = x.cue;
    const segs = Array.isArray(c.segments) && c.segments.length ? c.segments.map(([a, b]) => `${fmt(a)}-${fmt(b)}`).join(" + ") : `${fmt(c.in)}-${fmt(c.out)}`;
    return `| ${c.id || i + 1} | \`${basename(c.file)}\` | ${segs} | ${fmt(x.start)}-${fmt(x.end)} | ${fmt(x.end - x.start)}s | ${c.mode || "full"} | ${c.gainDb ?? 0} dB | ${c.crop || (c.fit || "cover")} | ${c.rights || "UNKNOWN - user review required"} | ${c.note || ""} |`;
  });
  writeFileSync(join(dir, "MEME_CUE_SHEET.md"), [
    "# Meme Cue Sheet", "", `- Video: \`${cfg.video}\``, `- Output: \`${out}\``,
    `- Total meme coverage: ${chunks.filter((x) => x.type === "meme").reduce((s, x) => s + x.end - x.start, 0).toFixed(3)}s`, "",
    "| ID | Source | Source in-out | Output in-out | Dur | Mode | Gain | Framing | Rights | Note |",
    "| --- | --- | --- | --- | ---: | --- | ---: | --- | --- | --- |", ...rows, "",
    "All rights are UNKNOWN unless verified by the user. Filenames claiming 'no copyright' are not proof.", "",
  ].join("\n"));

  const mainDur = Number(mainInfo.format?.duration || 0);
  const outDur = Number(outInfo.format?.duration || 0);
  const memeDur = chunks.filter((x) => x.type === "meme").reduce((s, x) => s + x.end - x.start, 0);
  const warnings = [];
  if (Math.abs(outDur - mainDur) > 0.2) warnings.push(`Duration drift ${(outDur - mainDur).toFixed(3)}s - inspect chunk boundaries`);
  const oa = streamOf(outInfo, "audio");
  if (!oa || Number(oa.sample_rate) !== 48000 || oa.channels !== 2) warnings.push("Output audio is not 48kHz stereo");
  writeFileSync(join(dir, "MEME_QC_REPORT.md"), [
    "# Meme QC Report", "", `- Main: \`${cfg.video}\` (${mainDur.toFixed(3)}s)`,
    `- Output: \`${out}\` (${outDur.toFixed(3)}s)`,
    `- Main stream: ${streamOf(mainInfo, "video")?.width}x${streamOf(mainInfo, "video")?.height} @ ${fpsOf(mainInfo)} fps`,
    `- Output stream: ${streamOf(outInfo, "video")?.width}x${streamOf(outInfo, "video")?.height} @ ${fpsOf(outInfo)} fps`,
    `- Meme cues: ${chunks.filter((x) => x.type === "meme").length}`,
    `- Meme coverage: ${memeDur.toFixed(3)}s (${(memeDur / mainDur * 100).toFixed(2)}% of runtime)`,
    `- Protected zones checked: ${(cfg.protected || []).length}`,
    `- Warnings: ${warnings.length ? warnings.join("; ") : "none"}`, "",
  ].join("\n"));
  if (warnings.length) console.log(`WARN ${warnings.join("; ")}`);
}

function selfCheck() {
  const cues = [
    { id: "A", file: "dummy.mp4", at: 10, in: 0.2, out: 1.2, mode: "full", file: "dummy.mp4" },
    { id: "B", file: "dummy.mp4", at: 12, in: 0.5, out: 0.8, mode: "sfx", file: "dummy.mp4" },
  ];
  assert.deepEqual(validateCues(cues, [{ start: 30, end: 40, reason: "test" }], MAX_MEME_SEC, false), []);
  assert.ok(validateCues([cues[0], { ...cues[1], at: 10.5 }], [], MAX_MEME_SEC, false).some((e) => e.includes("overlaps")));
  assert.ok(validateCues([{ ...cues[0], out: 4.0 }], [], MAX_MEME_SEC, false).some((e) => e.includes("exceeds 3s")));
  assert.ok(validateCues([{ ...cues[0], at: 35 }], [{ start: 30, end: 40 }], MAX_MEME_SEC, false).some((e) => e.includes("protected")));
  assert.ok(validateCues([cues[1], cues[0]], [], MAX_MEME_SEC, false).some((e) => e.includes("chronological")));
  assert.match(aspectFilter(1920, 1080, "cover"), /scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080/);
  assert.match(aspectFilter(1080, 1920, "fit"), /gblur=sigma=20/);
  const b = buildBreakpoints(20, cues, 0.067);
  assert.deepEqual(b.map((x) => x.type), ["aroll", "meme", "aroll", "meme", "aroll"]);
  assert.equal(b[2].start, 11.067);
  assert.equal(b[4].start, 12.3);
  console.log("SELF-CHECK OK (cue validation, aspect math, breakpoints)");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-check")) return selfCheck();
  const ci = args.indexOf("--cues");
  if (ci < 0 || !args[ci + 1]) throw new Error("Provide --cues <file>. Use --self-check for offline validation.");
  const cfg = JSON.parse(readFileSync(resolve(args[ci + 1]), "utf8"));
  const mainFile = resolve(cfg.video);
  const output = resolve(cfg.output || join(dirname(mainFile), `${basename(mainFile, ".mp4")}_memes.mp4`));
  const errs = validateCues(cfg.cues || [], cfg.protected || []);
  if (errs.length) throw new Error(`Invalid cues:\n- ${errs.join("\n- ")}`);

  const mainInfo = probe(mainFile);
  const mv = streamOf(mainInfo, "video");
  const ma = streamOf(mainInfo, "audio");
  if (!mv || !ma) throw new Error("Main video must have both video and audio streams");
  const spec = {
    width: Number(mv.width), height: Number(mv.height),
    fps: fpsOf(mainInfo), sr: Number(ma.sample_rate || 48000),
    ch: Number(ma.channels || 2), defaults: cfg.defaults || {},
  };
  const chunks = buildBreakpoints(Number(mainInfo.format.duration), cfg.cues, Number(cfg.defaults?.exitGap ?? 0.067));
  const tmpDir = join(dirname(output), "_meme_chunks");
  mkdirSync(tmpDir, { recursive: true });
  const paths = [];
  try {
    for (let i = 0; i < chunks.length; i++) {
      const part = join(tmpDir, `chunk_${String(i).padStart(3, "0")}.mp4`);
      if (chunks[i].type === "aroll") renderAroll(chunks[i], mainFile, spec, part);
      else renderMeme(chunks[i], mainFile, spec, part, tmpDir);
      paths.push(part);
      console.log(`[${i + 1}/${chunks.length}] ${chunks[i].type} ${fmt(chunks[i].start)}-${fmt(chunks[i].end)}`);
    }
    concatChunks(paths, output, Number(mainInfo.format.duration));
    writeReports(cfg, chunks, output, mainInfo, probe(output));
    console.log(`DONE ${output}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]).replace(/\\/g, "/").toLowerCase().endsWith("/apply_memes.mjs")) {
  try { main(); } catch (e) { console.error(`apply-memes: ${e.message}`); process.exitCode = 1; }
}









