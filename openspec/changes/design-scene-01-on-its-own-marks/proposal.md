# Proposal: scene 01 on its own marks

## Why

The owner rejected the fused film's picture as 「文字堆砌」, 「文字站在画面该在的位置」, and set
「全局性地，禁止手动坐标」 (D-101, 2026-12-02; T-13, 2026-12-04 `14:04:04`). Scene 01 opens the film and is the first
executed draft of its picture.

The two defects recorded against the 6 December round-9 stills were investigated on 2026-12-13
(`filmkit/build/runtime/work/films-session/fused-picture/scene-01-two-defects-2026-12-13.md`, 189 lines): round 9's
stills never entered the film, and the two named instances do not stand in the released `picture/film/scenes/f01/scene.js`.
What does stand is the kind they belong to: two places set a narration clause as free-standing text (01.6's
「今天这份更正后的序列」 at `scene.js:239-242`; 01.7's qualities clause at `scene.js:322-337`), and every mark is placed
by a typed coordinate (`CARD` line 45, `OUTPUT_X` line 256, `FOUR_X` line 343, `WORK_DY` line 260, `FOUR_DY` line 347).

## What Changes

- Scene 01 is rebuilt on the released scene as its base — not round 9's direction — through a layout primitive that
  derives each mark's place from measured content and declared relations; the typed coordinates the scene composes
  with are replaced.
- The two text places each carry a decision recorded in the code beside them: 01.6's name is kept as the name of the
  drawn series it is joined to; 01.7's clause is answered by the drawn bracket that already groups the three outputs,
  with the clause left to the caption.
- The pass is measured by the brief's acceptance (`§3.3`): within a stage no mark moves between states unless the
  narration names the movement; every legible string is listed beside the mark it names and the sentence that says
  it; the caption stays whole in every frame; both editions' `check-picture` pass with no gated finding; an
  independent frame judge sees the stills and a motion test before the owner, whose eye decides.
- Out of scope: the other 28 scenes' composition, beyond what Decision 8 moved in them (Decision 10); the narration's
  text (approved 2026-12-06, unchanged); the engine's thresholds and checks; the release (its own lane).
- Also carried, each by a decision recorded in the design: scene 07's cut and the guidelines' document's written lines
  (Decision 5, for the `check-picture` goal); every name's tone and two role colours across the film (Decision 8, the
  owner's decision of 2026-12-14); what that moved in the rest of the film, nine scenes' balance and the levels derived
  from the palette (Decision 10); and the narration's hearing records, from the December build the owner asked this
  lane to run (Decision 9).
- The release record's byte comparison leaves the film's tests to `filmkit verify --release`, which owns it through the
  gate `film-reproduction`; the film's test keeps the format policy's film-bound sources equal to the declaration's
  (Decision 11). The Change repairs a gate that refuses every lane of a next edition, not the record: `content/release.json`
  keeps the bytes 2.0.0 published.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `film-reproduction`: the portable proof holds the format policy's film-bound sources to the declaration's, and the
  comparison alone refuses a source that differs from the release record.

## Impact

- `picture/film/scenes/f01/scene.js`, `picture/film/scenes/f01/work.js` and the layout module they gain under
  `picture/film/`; the shared mark and name modules (`case/signs.js`, `naming/names.js`, `palette.js`); scene 07's cut.
- Every scene's names and role colours in both editions (Decision 8).
- The marks of scenes 02, 07, 13, 21, 22, 24, 25, 27 and 29 in the edition each was refused in, and the levels the
  film derives from its palette (`drawing/colour.js`, `drawing/levels.js`, `case/arrival.js`): every authority or
  evidence mark at rest, and scene 26's English seal (Decision 10).
- `content/film.toml`'s hearing records and `content/en/voice-reference.json`: no script change; the English soundtrack
  differs at 19.3, which is narrated anew (Decision 9).
- Both editions' picture rebuild and `check-picture` records.
