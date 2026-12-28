# Translations

The README exists in 23 languages. English is the repository's main language
and the source every translation mirrors; it stays at the repository root as
[`README.md`](../README.md). Hindi sits right after English, then the rest
follows OpenMySet's README language order.

All 22 translations live together in the [`readme/`](../readme/README.hi.md)
folder (`readme/README.<code>.md`) so the repository root stays clean. GitHub
renders the root English README as the landing page.

## Single source of truth

[`config/languages.json`](../config/languages.json) defines the language bar:
display order, file names, labels, and file locations. Nothing else may define
order. The validator builds the expected language bar for each README's folder
and compares it to the file:

- Root `README.md` links to English as `README.md` and translations as
  `readme/README.<code>.md`.
- Files in `readme/` link to English as `../README.md` and to sibling
  translations as `README.<code>.md`.

## What CI enforces

[`readme-lint.yml`](../.github/workflows/readme-lint.yml) runs on every PR or
push that touches READMEs, translation tooling, or assets, and executes
`npm run check`, `npm test`, and `node scripts/check-readmes.mjs`. The
validator fails the build when any README has:

- an invalid encoding or a UTF-8 BOM;
- a language bar that differs from `config/languages.json` in order, labels,
  or links for that file's folder, or one that sits after the first `---`
  separator;
- a heading count or code-fence count that differs from the English README;
- a missing `> [!TIP]` callout;
- relative links that resolve to different repository paths than the English
  README, or links that resolve to no file;
- a footer social icon sequence other than
  `instagram, x, linkedin, youtube, whatsapp`;
- a missing README-lint badge;
- untranslated English text (the tagline or the footer heading) in a
  translated file.

## Adding a language

1. Copy `README.md` to `readme/README.<code>.md` using OpenMySet's file naming
   (`gr` for Greek, `br` for Portuguese (Brazil), and so on).
2. Translate the prose only. Keep badges, the logo, the language bar, code
   blocks, command examples, link targets (with the `../` prefix for repository
   links), and the footer icons identical.
3. Add the language to `config/languages.json` in display position (English
   first, Hindi second, then the remaining order OpenMySet uses).
4. Add the same language entry to the language bar in **every** README, using
   the correct relative link for each file's folder (the validator enforces
   this, so run it locally).
5. Run the checks:

   ```bash
   npm run check
   npm test
   node scripts/check-readmes.mjs
   ```

6. Open a PR with a linked issue; `README multi-language lint` and
   `Issue & label gate` must both pass.

## Local commands

```bash
node scripts/check-readmes.mjs            # validate all READMEs
node scripts/check-readmes.mjs --root dir # validate a staged copy
npm test                                  # governance, skills, and README suites
npm run check                             # syntax check for all scripts
```
