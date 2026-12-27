# Proposal: redraw the picture shot by shot

## Why

The film's two picture rules — `picture-standard.md` §九 (at most four words drawn in a frame) and
`design-language.md` rule 3 (one accent colour in a frame) — protect legibility: at any moment the viewer holds about
four chunks, and the frame must say what the sentence being spoken says. The Change
`redraw-the-picture-to-the-two-rules` (branch `work/20261220-redraw-the-picture-to-the-two-rules`, not merged) made the
per-frame count the goal. It reached zero frames over four names and one accent (zh 52 291 frames, en 49 261) and passed
check-picture, both whole-film previews and twelve rounds of independent review, but along the way 62 Chinese and 68
English phrases were never drawn; stages replaced names by counts (scene 12's four sources of bias as four rings, scene
13's eight conditions as eight ticks); content was removed (scene 11's 委托范围, scene 22's unspoken state names,
English scene 23's page pointer); and marks stayed on screen with no name, first as blank boxes and bars and then hidden
behind faint recall lines. On 2026-12-24 the owner named this the proxy taking the place of its essence and chose a
shot-by-shot redraw: the two rules stay as written, and the picture is drawn again.

## What Changes

- Every spoken sentence becomes one shot: a complete picture that reads by itself, with at most four names and at most
  one role colour. A sentence that names more than four things is carried by successive sub-shots on its own words,
  each complete and each within the four names.
- In a shot every drawn mark that means something is named while it is on screen: marks and names arrive on their
  words and leave together. No mark of an earlier shot stays unless this shot names it again. No count stands in for a
  name, and no faint row recalls a departed name.
- Content is kept: every name the settled picture drew appears in a shot of the sentence that says it, and no phrase is
  dropped to meet the count.
- Both editions, all 29 scenes, and the shared modules they draw through.

## Capabilities

### New Capabilities

None: this Change redraws the picture and declares no new capability.

### Modified Capabilities

None: it declares no delta to a capability's specification.

## Impact

- `picture/film/scenes/` (29 scenes, both editions) and the shared modules they draw through. The budget and per-stage
  repairs of the first redraw are not carried over.
- Both editions' `check-picture`, the whole-film motion preview, a name-coverage check against the settled composition,
  an independent judge's round and the owner's stills.
- Not in scope: the narration's text and cast, the timing and edition lengths, the wording of the two rules, filmkit,
  the release, and the branch of the first redraw.
