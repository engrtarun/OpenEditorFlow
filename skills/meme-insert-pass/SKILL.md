---
name: meme-insert-pass
version: 1.0.0
description: Audit, sanitize, and insert Hinglish/Bollywood video memes into a finished talking-head video with full-screen video+audio cutaways, aspect-ratio-safe framing, loudness matching, protected-zone checks, cue sheet, and QC report. Use for "meme lagao", "meme insert karo", "meme pass", "full screen meme", "meme audio + video dono", "meme size 16:9 kaise", "meme timing kahan lagani hai", "meme template audit karo", or any meme insertion / meme cue-sheet / meme QC task on a locked edit.
---

# Meme Insert Pass (v1.0.0 — canary)

Insert **video memes** — picture **and** sound — into a finished, locked talking-head
video. Default is a **full-screen cutaway**: the meme replaces the frame for
0.30-2.50s, with a hard cut in and out. No zoom, no fade, no shake, no animation.

Grounded in the measured rules from:
- `C:\Users\pocot\Videos\language\output_v2\meme_audit_report.md` (M01-M08 audit, tiers, LUFS, cropdetect, exact placements)
- `C:\Users\pocot\Videos\Job Need\JobVideo\V3.2\JobNeed_V3.2_Meme_Cue_Sheet.md` (cue-sheet columns, gain dB, copyright flags)
- `C:\Users\pocot\Videos\Job Need\JobVideo\V3.2\JobNeed_V3.2_Asset_Index.md` (template inventory + rights column)
- `C:\Users\pocot\Videos\Job Need\DEEPSEEK_BROLL_MASTER_INSTRUCTION_FINAL_12_PERCENT.md` (protected zones, +/-1.5s buffers, 12% cap)
- `C:\Users\pocot\Videos\Job Need\Antigravity_JobNeed_V3.2_CutRepair_Memes_QC.md` (never cut by SRT alone, preserve humour)
- Template pool: `C:\Users\pocot\Videos\memes\` - read-only, originals never modified.

## Quick answers (every recurring question, settled)

| Question | Rule |
| --- | --- |
| Meme sirf audio hai ya video bhi? | **Video + audio dono.** Default `full` mode replaces picture and sound. `sfx` mode exists only for genuine sound-effect templates (duck quack, beep) when you explicitly want audio-only. |
| Full screen hai ya PiP? | **Default full-screen** (`mode: "full"`). Use `pip` only when the host must keep talking through the joke: blurred held A-roll + 68% centered meme + crisp white border. |
| Main video 16:9 ho to meme ka size? | **Match main video's aspect ratio and pixel size exactly** (`WxH` from `ffprobe`). Never stretch, never letterbox/pillarbox bars. Scale with `force_original_aspect_ratio=increase`, then center `crop=W:H`. |
| Meme 4:3 / 9:16 / ultrawide ho to? | First strip black bars with `cropdetect`, then center-cover crop to main `WxH`. If the punchline face gets cut, switch that cue to `fit` (scaled + blurred background fill of the same frame, still no plain black bars). |
| Main 9:16 (Reels/Shorts) ho to? | Same rule inverted: target = main `WxH`; crop the meme to 9:16, never pad to black. |
| Kitni der tak meme dikhe? | `0.30-2.50s` hard ceiling `3.00s`. Trim leading silence, dead stares, "LINK IN DESCRIPTION" end-screens, setup lines. Stitch two punchline segments only if the gap is dead air. |
| Kitna loud? | A-roll `-14.5 LUFS`, TP `-2.0 dBTP`. Full-screen meme `-16.5 LUFS`, TP `-4.0 dBTP`. SFX `-18 LUFS`, TP `-6 dBTP`. Meme sits slightly below dialogue. |
| Kahan lagana hai? | On the punchline landing, never mid-word. Leave `67-100ms` exit gap before returning to A-roll. Never cover important dialogue or the creator's reaction after a joke. |
| Animation? | **Zero** - no zoom punch, no fade, no shake, unless the user explicitly asks. |
| B-roll ke saath conflict? | Existing `[MEME]` moments +/-1.5s are **protected no-new-B-roll zones**. New meme coverage counts toward the video's visual-change budget; keep total added visual coverage under 12% if a B-roll pass also ran. |
| Copyright? | All `C:\Users\pocot\Videos\memes\` templates are `UNKNOWN - user review required`. Never trust a filename saying "No copyright". Every cue sheet row carries a Rights column. |
| SRT timing ka bharosa? | **No.** SRT is a reference, not proof. Inspect actual audio waveform and frames before locking a cut. |

## Workflow

1. **Audit templates** - run `scripts/audit_memes.mjs` against the memes folder:
   ```
   node scripts/audit_memes.mjs --dir "C:\Users\pocot\Videos\memes" --out "<workDir>\meme_audit"
   ```
   Produces `meme_assets.json`, `MEME_AUDIT.md`, and optional contact sheets (`--sheets`).
   Read the contact sheets before choosing in/out points. Report flags duration,
   resolution, fps, audio presence, detected black bars (`cropdetect`), silence,
   and loudness.

2. **Write a cue sheet** - copy `references/cue-schema.json`, fill one object per
   insertion. `at` is seconds in the main video where the meme starts; `in`/`out`
   are seconds inside the source meme; `mode` is `full` (default), `pip`, or `sfx`.
   Optional `crop` overrides auto-detected black bars, `fit` chooses blur-pad over
   cover-crop, `gainDb` adds trim gain, `protected` lists forbidden ranges.

3. **Validate and render** - `scripts/apply_memes.mjs`:
   ```
   node scripts/apply_memes.mjs --cues "<workDir>\cues.json" --self-check
   node scripts/apply_memes.mjs --cues "<workDir>\cues.json"
   ```
   Validates cues (monotonic, non-overlapping, <= 3.0s, source exists, protected
   ranges respected), conforms every meme to the main video's `WxH`/fps/48kHz
   stereo, normalizes loudness, renders each segment, then concatenates into one
   MP4. Writes `MEME_CUE_SHEET.md` and `MEME_QC_REPORT.md` next to the output.

4. **QC** - check `MEME_QC_REPORT.md` for output duration, stream match, and any
   warnings; spot-check frame stills at each cue boundary. If `ffprobe` shows a
   duration drift > 0.2s, stop and inspect chunk boundaries.

## Rules that must never be broken

- Original video and `C:\Users\pocot\Videos\memes\` stay untouched; write to a new output path.
- No cut inside a spoken word, no deletion of the reaction after a punchline, no rewrite of dialogue.
- Never insert over a locked `[Creator]` clip or inside an existing `[MEME]` +/-1.5s zone.
- Never stretch an image, never add plain black bars, never exceed 3.00s per meme.
- Every rendered cue appears in the cue sheet with source file, in/out, placement,
  mode, gain, and rights flag.

## Canary limits (`shortcut:`)

`shortcut: A-roll chunks are re-encoded with libx264 CRF 18, not byte-identical stream copies; upgrade to segment stream-copy when source is already aligned to GOP boundaries.` Also: single-pass `loudnorm` (two-pass measurement not yet automated), and no speech/waveform auto-detection - pick in/out from contact sheets and waveform manually.

## Self-check

`node scripts/apply_memes.mjs --self-check` asserts cue validation, aspect math, and
timeline breakpoint construction without requiring ffmpeg or media files.
