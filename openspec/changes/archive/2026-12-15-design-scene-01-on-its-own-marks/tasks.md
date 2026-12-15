# Tasks

## 1. The layout primitive and the scene

- [x] 1.1 Add the layout primitive under `picture/film/`: a group of measured boxes and a declared relation (row,
      column, stack, centred band) in, every mark's box out. Unit-tested in the film's test setup. Done when a test
      shows derived positions for given content and no mark's place is a typed x or y (callers pass only the
      stage's frame edges and centre).
- [x] 1.2 Rebuild `caseStage` on the primitive: card, chart, names, links and tags placed through it, the stage's
      typed coordinates gone. Done when the stage's marks are all placed by the primitive and the frame audits accept
      its states.
- [x] 1.3 Rebuild `thenStage` on the primitive; record Decision 3 beside the 01.6 name. Done as 1.2.
- [x] 1.4 Rebuild `workStage` on the primitive as Decision 7 and Round 7 draw it; record Decision 4 in its header
      and leave the qualities' clause to the caption, answering a thin stage in the arrangement, not the words.
      Done as 1.2.
- [x] 1.5 Rebuild `fourStage` on the primitive. Done as 1.2.

## 2. The acceptance the brief states

- [x] 2.1 Mark positions: within each stage, every mark present in one state and the next stays at the same
      position (0 px at 1920×1080) unless the narration names the movement. Done when the paint traces of both
      editions show it for every state pair. Held at `e5de3683…`: no mark moves within a stage in either edition
      (`build/evidence/design-scene-01/positions-r9.md`), and again at the final `42cf729c…`, whose dumps are set-equal
      to those (its addendum). Sampled once more at `98723e1d…` (the formatter's output and the four stage's split),
      where both editions' dumps are byte-identical to the `42cf729c…` ones (`scene01-{zh,en}-r11.json`).
- [x] 2.2 Legible strings: every string at opacity 0.3 or more, every 0.1 s, in both editions, listed beside the
      mark it names and the sentence that says it; a string with no mark is cut or its mark is drawn. Done when the
      list is recorded and every string has its mark and sentence. Regenerated at `e5de3683…`: 22 strings in each
      edition, each with its mark and sentence (`legible-zh.md`, `legible-en.md`); regenerated again at `42cf729c…`,
      byte-identical, and the strings the `98723e1d…` dumps carry are the same, those dumps being byte-identical.
- [x] 2.3 Caption band: every cue whole through scene 01 in the captioned edition. Done when measured over the band
      as passes 035o–035s measured it. Held on the r9 previews at `e5de3683…`: zh 13 cues and en 17, every cue whole
      (`build/evidence/design-scene-01/band/r9/`); and on the r10 previews at `42cf729c…`, whose reports are
      byte-identical (`band/r10/`).

## 3. The checks and the eye

- [x] 3.1 Render both editions' scene 01 stills and a motion test; each edition's `check-picture`
      reads `verdict: "pass"` with no gated finding. Done when it holds on the Change's final composition; the
      passes of 2026-12-14 at `fa22217f` predate the two work-stage redraws and Decision 8 (code review r1, M5).
      Held at `e5de3683…` on 2026-12-15: zh 52 291 frames, en 49 261, no gated finding (`tickets.md`, 12:28). Held
      again on the Change's final composition `98723e1d…` (the formatter's output and the split): both editions
      `verdict: "pass"` with the same counts (17:36, `measure/check-picture-r11.log`).
- [x] 3.2 An independent frame judge (a fresh reader) sees the stills and the motion test. Done when its findings
      are answered. Round 5 (`judge-r5.md`) answered in design.md; B2's structure tier by the owner (D-193); B2's
      field and case stage, B3, B4, M3 and M4 go to the owner as the film's own questions.
- [x] 3.3 The owner's eye: one still and one motion test, copied into the session folder with a relative link
      (D-158). Done when they are put to him. The r7 stills were put to him (D-190: 「能过」, 2026-12-15
      07:06:04); the r8 motion tests (`zh-0-49-preview-r8.mp4`, `en-0-44-preview-r8.mp4`) are in the session
      folder and are put to him with the 10:2x report.

## 4. The proof's film-checks gate

- [x] 4.1 Hold the release record's byte comparison to `filmkit verify --release` alone (Decision 11): the film's test
      keeps the format policy's film-bound carriers equal to the declaration's `[release] sources`, less the record,
      and `film-reproduction`'s requirement states that division. Done when `pytest -q tests` passes on this Change's
      head, with every film-bound source the lane changed. Done on 2026-12-15: `pytest -q tests` 15 passed on the
      head that holds this decision, and `openspec validate --strict` reports the Change valid with its one delta.
