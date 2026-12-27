# Tasks: redraw the picture shot by shot

## 1. Shots and their content, read from the settled picture

- [x] 1.1 List, per scene and edition, the spoken sentences (their first and last words) and, from the settled
      composition, the names it draws in the scene (roles label, chapter, title; the two tags left out). Done when the
      two lists are recorded for all 29 scenes in `build/evidence/redraw-the-picture-shot-by-shot/`.
      Evidence: `sentences-{zh,en}.json`, `names-baseline-{zh,en}.json` (29 scenes each).
- [x] 1.2 Write the shot plan of each scene: for each sentence its shot, its sub-shots where it names more than four
      things, the names (at most four in any frame) and the marks. Done when every sentence of both editions has a plan
      whose names cover the catalogue of 1.1. Evidence: `shot-plan-01.md` to `shot-plan-29.md` in
      `build/evidence/redraw-the-picture-shot-by-shot/`.

## 2. Shot grammar and the redraw

- [x] 2.1 Build the shared shot helpers (a shot in and out, marks with their names, no residue) and redraw one
      reference scene, 04, in both editions. Done when its 7 sentence shots read as a reviewable set of stills.
      Evidence: `picture/film/timing/shots.js`, `shot-plan-04.md`, stills and the M3/M4 scan in
      `build/runtime/work/shot-redraw/`; names at reading contrast most 4 and one role colour, zero frames over.
- [x] 2.2 Redraw scenes 01 to 06 in both editions. Done when each scene's scan holds names at reading contrast at
      most 4 and one role colour with zero frames over, its catalogue is covered, and its stills read; the engine's
      light audit runs on the built films in 3.1. Evidence: `shot-plan-01.md` to `shot-plan-06.md`, stills and the
      `m3leg.mjs` / `coverage.mjs` scans in `build/runtime/work/shot-redraw/`, commits a6cdede, 85a73dd, 098d88c and
      those before them for scenes 03 to 05.
- [x] 2.3 Redraw scenes 07 to 13 in both editions. Done as 2.2. Evidence: `shot-plan-07.md` to
      `shot-plan-13.md`, stills and the `m3leg.mjs` / `coverage.mjs` scans in `build/runtime/work/shot-redraw/`,
      commits 874e9e5, b02198b, 6691309, b00c0c3, 01a4d41, 219777e and 270e69b.
- [x] 2.4 Redraw scenes 14 to 20 in both editions. Done as 2.2. Evidence: `shot-plan-14.md` to
      `shot-plan-20.md`, stills and the `m3leg.mjs` / `coverage.mjs` scans in `build/runtime/work/shot-redraw/`,
      commits af8f327, 4efb9b8, 0298296, 7315291, c8af329, b61c656 and 3975765.
- [x] 2.5 Redraw scenes 21 to 29 in both editions. Done as 2.2. Evidence: `shot-plan-21.md` to `shot-plan-29.md`,
      stills and the `m3leg.mjs` / `coverage.mjs` scans in `build/runtime/work/shot-redraw/`, commits c696fd0, 69bc6e6,
      752a5b5, df063ba, 45c611a, b270062, 2d0abb7, 7233156 and 26aa006.

## 3. Verification and the owner's eye

- [x] 3.1 Both editions pass `check-picture` and the whole-film motion preview with no gated finding; most names in a
      frame four and most role colours one, zero frames over; every name of 1.1 drawn in some frame; no phrase drawn
      in part. Done when the counts and verdicts are recorded beside bundle `picture/film.js`'s hash. Evidence:
      `build/evidence/redraw-the-picture-shot-by-shot/verification-3-1.md` on commit 234042d (bundle sha256
      `4e0bfca5…`, after the lint cleanup that draws the same picture; zh 52291 frames, en 49261; check-picture pass
      zh and en, whole-film preview pass zh and en, gated 0 each; M3 max 4, over 4 zero, M4 max 1, over 1 zero;
      coverage missing 0 outside scene 04's two rows drawn in scene 03).
- [x] 3.2 An independent judge, asked whether each shot is complete and self-contained (no unnamed mark, no missing
      content) as well as whether it says its sentence, names no blocking or material finding; the owner sees the
      stills. Done when his answer is recorded. Evidence: `build/evidence/redraw-the-picture-shot-by-shot/judge-r7.md`
      (all 29 scenes, no blocking or material after the fixes; stills `build/runtime/work/shot-redraw/stills2-judge/`,
      index `judge-index-{zh,en}.md`). The owner answered 「你自行做最佳决策」 on 2026-12-27 after the request to see the
      stills; the session records the answer on the judge's findings.
- [x] 3.3 Archive this Change and land the picture. Done when the archive proof passes and `ethos land` moves
      `dev` to the Change's tip. The first redraw Change (`redraw-the-picture-to-the-two-rules`) is superseded by
      this one and stays on its own unmerged branch, outside this Change's scope (design Non-Goals).
