# Tasks: redraw the picture shot by shot

## 1. Shots and their content, read from the settled picture

- [x] 1.1 List, per scene and edition, the spoken sentences (their first and last words) and, from the settled
      composition, the names it draws in the scene (roles label, chapter, title; the two tags left out). Done when the
      two lists are recorded for all 29 scenes in `build/evidence/redraw-the-picture-shot-by-shot/`.
      Evidence: `sentences-{zh,en}.json`, `names-baseline-{zh,en}.json` (29 scenes each).
- [ ] 1.2 Write the shot plan of each scene: for each sentence its shot, its sub-shots where it names more than four
      things, the names (at most four in any frame) and the marks. Done when every sentence of both editions has a plan
      whose names cover the catalogue of 1.1.

## 2. Shot grammar and the redraw

- [x] 2.1 Build the shared shot helpers (a shot in and out, marks with their names, no residue) and redraw one
      reference scene, 04, in both editions. Done when its 7 sentence shots read as a reviewable set of stills.
      Evidence: `picture/film/timing/shots.js`, `shot-plan-04.md`, stills and the M3/M4 scan in
      `build/runtime/work/shot-redraw/`; names at reading contrast most 4 and one role colour, zero frames over.
- [ ] 2.2 Redraw scenes 01 to 06 in both editions. Done when the scene passes the engine's light audit and its stills
      read.
- [ ] 2.3 Redraw scenes 07 to 13 in both editions. Done as 2.2.
- [ ] 2.4 Redraw scenes 14 to 20 in both editions. Done as 2.2.
- [ ] 2.5 Redraw scenes 21 to 29 in both editions. Done as 2.2.

## 3. Verification and the owner's eye

- [ ] 3.1 Both editions pass `check-picture` and the whole-film motion preview with no gated finding; most names in a
      frame four and most role colours one, zero frames over; every name of 1.1 drawn in some frame; no phrase drawn
      in part. Done when the counts and verdicts are recorded beside bundle `picture/film.js`'s hash.
- [ ] 3.2 An independent judge, asked whether each shot is complete and self-contained (no unnamed mark, no missing
      content) as well as whether it says its sentence, names no blocking or material finding; the owner sees the
      stills. Done when his answer is recorded.
- [ ] 3.3 Archive the two Changes (this one and the first redraw) and land the picture.
