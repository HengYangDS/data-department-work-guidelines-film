# Proposal: settle scene 01's five findings

## Why

The owner passed scene 01's stills on 2026-12-15 at 07:06 (`「能过」`, D-190). The independent frame judge's round 5
(`build/evidence/design-scene-01/judge-r5.md`) left five findings outside that pass, and on 2026-12-15 at 18:11:41 the
owner put all five to the next edition in one message: `「下版一并处理」` (D-203). Each finding carries its own
measurement, so none is a matter of taste to be argued again:

- **B2, the field tier.** The fog's brightest trace reads 48.7% of the focus where the field tier allows 40%.
- **B2, the case stage.** Its marks are drawn at ink, outside the frame's focus, where the standard's clause 4 keeps
  brightness inside the focus.
- **B3, the four stage's opening.** The stage opens with a 1.97 s dip before its sentence begins to be drawn.
- **B4, the four stage's reading.** It reads as a legend, as a data vendor's folded page, and its 「行动」 is drawn as
  a dash rather than as the sentence's own direction.
- **M3 and M4, film-wide.** Words per frame and accents per frame exceed what the standard allows; both are the
  owner's decisions, not the picture's.

## What Changes

- The fog's brightest trace comes to or under 40% of the focus in both editions, with the structure tier where D-193
  put it and `line` unchanged.
- The case stage's marks come inside its own focus: clause 4's measure passes on its stills in both editions.
- The four stage opens without the dip: its first mark appears on the word that names it, and the stage's opening
  frame carries the sentence it belongs to.
- The four stage is drawn as its sentence, not as a legend or a table: no folded-page rows, and 「行动」 leaves as the
  direction the sentence gives it.
- M3 and M4 stay the owner's: this Change puts their numbers and the cost of each way out to him and changes no
  picture for them until he answers.

## Capabilities

### New Capabilities

None: this Change moves the picture and declares no new capability.

### Modified Capabilities

None: it declares no delta to a capability's specification.

## Impact

- `picture/film/scenes/f01/` (the case stage's marks, `work.js` and `four.js` where the fog and the four stage are
  drawn) and the shared modules they call for tone (`palette.js`, `drawing/levels.js`) where a measurement requires it.
- Both editions' picture and `check-picture`; an independent judge's next round; the stills the owner sees.
- Not in scope: the narration's text (approved and published), the engine's gates and thresholds, the release (its own
  lane), and every other scene's composition.
