# Changelog - meme-insert-pass

## [1.0.0] - 2026-12-29

Canary release: first public version of the meme insertion pass.

- **`SKILL.md`:** frontmatter + quick-answer rules for video+audio memes, full-screen default, 16:9 exact main-size matching, no animations, duration/loudness/gap targets, protected `[MEME]` zones, 12% budget, and UNKNOWN rights.
- **`scripts/audit_memes.mjs`:** read-only template audit (`ffprobe`, `cropdetect`, `silencedetect`, `ebur128`, 4 fps contact sheets) writing `meme_assets.json` and `MEME_AUDIT.md`.
- **`scripts/apply_memes.mjs`:** validates cue sheets (source duration, 3.0 s hard max, overlaps, protected zones), then renders `full` (full-screen video+audio), `pip` (68% centered, white border, blurred A-roll), or `sfx` (ducked A-roll audio + layered meme audio) chunks with stitched `segments`, exact `WxH @ fps` normalization, `-14.5 / -16.5 / -18 LUFS` loudness targets, and `MEME_CUE_SHEET.md` + `MEME_QC_REPORT.md` output.
- **`references/cue-schema.json`:** example cue-sheet config.

### Verification evidence (2026-12-29)

- `node --check` on both scripts; `--self-check` passes (cue validation, aspect math, breakpoints).
- Synthetic 5 s 1280x720 main + 640x360 meme smoke: `full`, `sfx`, `pip`, and multi-segment stitched renders; 1280x720@30, 48 kHz stereo, 0.033 s duration drift, full meme audio -16.5 LUFS, no black bars, PiP frame visually checked.
- Protected-zone violation rejected with exit 1.

### Known limits (canary)

- A-roll is re-encoded at CRF 18 (not stream-copied) so loudness and frame rate match across chunks; single-pass `loudnorm` is used.
- Manual `in`/`out` selection from contact sheets; no automatic punchline detection.
- Rights remain UNKNOWN for every template unless verified by the user.
