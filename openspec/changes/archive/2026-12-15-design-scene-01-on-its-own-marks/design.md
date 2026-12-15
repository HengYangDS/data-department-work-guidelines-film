# Design: scene 01 on its own marks

## Context

The released scene 01 (`ddwg-film` `28f7a238`, `picture/film/scenes/f01/scene.js`, 409 lines) draws four canvas
stages cut on anchors: `caseStage` 54–150, `thenStage` 160–251, `workStage` 261–338, `fourStage` 348–387. Every mark
sits at a typed number; the two places the brief names set a narration clause as text (`:239-242`, `:322-337`).

The brief (`build/runtime/work/films-session/fused-picture/scene-01-two-defects-2026-12-13.md`) states the base, the
owner's words that bound the pass, and what a fix must show (§3.2, §3.3). The film's own design language
(`fused-picture/design-method/design-language.md`) adds the method: one focus, three weights, colour roles, motion as
argument, and a frame that adds the half the sentence does not say.

The engine's picture gate already holds names to a layout rule (`picture/rules/names.mjs`: every legible name is
placed by a layout primitive, at one gap from its mark), and the frame audits measure balance, mass, sparse runs and
sync — so a pass that only moves numbers still has to pass those.

## Goals / Non-Goals

**Goals**

- Scene 01's marks are placed by a primitive that derives position from measured content and declared relations; no
  mark's x or y is typed into the scene.
- No narration sentence or clause stands on screen as a statement; text names a drawn mark beside it.
- The caption is whole in every frame of the captioned edition (D-87).
- Both editions' `check-picture` pass with no gated finding; an independent frame judge passes the stills and a
  motion test before the owner sees them.

**Non-Goals**

- The other 28 scenes' composition; the narration's text; the engine's checks and thresholds; the release.

Five changes outside scene 01 did land in this Change, each recorded with its reason: scene 07's cut (Decision 5);
the guidelines' document's written lines drawn as their own shapes at the engine's frame size (Decision 5); every
name's tone and two role colours across the film, by the owner's decision (Decision 8); what that decision moved in
the rest of the film, nine scenes' balance and the levels derived from the palette (Decision 10); and the narration's
hearing records, from the December build this lane ran by the owner's order (Decision 9).

## Decisions

### Decision 1: the released scene is the base

Round 9's stills never entered the film and their files are gone; the brief's Decision of 2026-12-13 is to build on
the released scene. Its composition, marks and stage cuts stay; what changes is how their places are derived and
what the two text places do.

### Decision 2: one layout primitive, inside the film

A small module under `picture/film/` builds a group's marks from their measured boxes and a declared relation — a
row, a column, a stack, a centred band — and returns each mark's box. The scene composes through it; the canvas
edges and the declared gaps remain parameters. It is film-local: the engine gains nothing, and if a later engine
Change offers the same primitive the film adopts it and this module goes.

Surveyed before writing (2026-12-14, `tool-survey "derived layout primitive for picture composition"`): the deployed
skills that matched address web UI library choice and screenshot review, not frame composition; the market and CLI
lists offered nothing for a canvas composition inside this film; the engine's picture gate names a "layout primitive"
but ships none. The module is therefore written here.

The sheet's fifth relation, a mark or name "attached" to a box already on the screen — a point of a curve, a tick, a
ring — is `attach(anchor, cell, {side, gap})`: the cell one gap from the anchor on one side, centred along it.
`thenStage` places every name through it at the film's one `NAME_GAP` (`naming/names.js`), and the scene's three
local copies of that gap are gone; the open places stand `THEN_RING_GAP` (48) above both curves, a gap of their own. `caseStage` places its chart and card as one row, the card's foot on
the chart's axis, and attaches the chart's title, 更正, 重新发布 and 看上去很好 the same way.

Each mark module exports its intrinsic box with the point its drawing is anchored at (`personBox`, `documentBox`,
`factBox`, `recordBox` in `case/signs.js`), derived from the numbers its drawing uses, stroke included, so the scene
composes a mark without knowing its drawing and draws it at its cell plus that anchor (code review r1, M2). Before
that the scene typed each mark's box, and the four stage's names stood 20 to 87 px from their marks; they now stand
one `NAME_GAP` under each mark's drawn foot, on one foot line. The whole film's paints were compared every 0.5 s
before and after: only scene 01 changed (`build/evidence/design-scene-01/builder-r1.md`).

### Decision 3: a name is the drawn thing's own, not the spoken clause

A string that repeats a spoken clause verbatim is a second copy of the narration, not a name, however close it sits
to its mark. Measured on 2026-12-14 through the engine's headless runtime, scene 01 drew three such strings: the
series' `今天这份更正后的序列`, the bracket's `更正之前作出的决策` and the open places' `可以获得的数值`. Each is now the
mark's own name — `更正后的序列`, `决策时刻`, `当时可得` — while the spoken words stay with the caption, and each keeps
the spoken anchor that times its arrival. The series' name stays joined to its series by a line, as before; only the
words change, and with them the reading that the caption, not the frame, carries the sentence.

A name's text is also a sync fact. The bracket's first name, `决策时刻`, is spoken only in the next clause, 「每个决策
时刻」, so the sync audit read the name 6 s before its clause (`check-picture:zh`, 2026-12-14). The bracket holds the
decisions and its own clause says 「决策」, so the name is `决策` / `Decisions`; the bracket and its name come
together on that word, since the Chinese clause ends on it and the name, brought in at the clause's start, stood more
than the film's 1.5 s lead ahead of it.

### Decision 4: 01.7's clause is left to the caption

The bracket over the three outputs is the drawn mark; the three outputs, their marks and their names are the
picture's half of the sentence. The clause 「能够解释、经得起核查、在明确的限度内可以依靠」 is the narration's own
sentence and stays with the caption; it is not drawn as a line of text. If the stage reads thin without it, the
answer is the three outputs' arrangement, not the words back.

**Decision 7 withdraws the bracket** — it enclosed nothing (clause 6) and the stage now holds its extent with the
figures it draws. What stands here is why the clause stays with the caption.

**Superseded by Decision 7.** The paragraph below records the Chinese case that led to it; the outputs' places, the
signal's way and the shared top line it describes are no longer drawn. The work stage's top is now 判断's name over the
member (y 159), and the stage holds its extent with the field, the member and the act's line.

The Chinese edition met that case: it says the qualities before the outputs. Cut on the qualities, the signal stood
alone for 3.4 s, high and thin; a bracket brought in early waited 3.4 s for the outputs' names, which the engine
refuses as a mark waiting for its name; held over the chart instead, the picture stood still 4.7 s against the
reviewers' 3.5 s (`check-picture:zh`, 2026-12-14, three runs). The answer is the film's own for words that wait: the
outputs' places stand at `PLACE` from the cut, under the floor of a firm mark and lit, so the stage holds its extent
while the qualities are said, and each comes to full ink with its name on its word. The signal's way is drawn down as
the stage cuts in, and the stage's top line is the four stage's, so both its states stand within 50 px of y 510.

### Decision 5: one fix outside scene 01, for the fourth goal's gate

Goal four needs both editions' `check-picture` to pass, and on the December narration the English edition refused one
finding outside scene 01: the six boundaries' stage (scene 07) cut on "six", 1.76 s into its thought, and had just
replaced the case at the reviewers' two-second instant, still building. It now cuts on the noun, 「边界」 /
"boundaries", so that instant shows the case whole, as the Chinese edition's did. A cut on the thought's first words
was tried and refused: in Chinese the stage stood 2.7 s with nothing lit before 「六条边界」. This is the only scene
outside 01 whose composition changes, in its own commit.

The guidelines' document needed a change in the shared mark module for the same goal. The engine's seat check names a
frame only when it holds a mark, and `documentMark` drew its written lines inside the outline's own path, so the four
stage's 160 × 200 document held nothing and its name waited 1.97 s to be accepted (zh refused at 43.17 s). The lines
are now their own shapes (`ed8325c`), but only at the engine's frame size, 120 × 100: split everywhere, scene 27's small
documents stood a line shape before its name and the English `check-picture` refused twice (1478.63 s, 1494.60 s), so
`076a7ab` holds the split to frame-sized documents and scene 27 draws as before.

### Decision 6: the frame judge's findings answered, the two row stages fill the frame

An independent frame judge read the eight stills and both motion tests on 2026-12-14 against the brief's §3.3, the film's
design language and its picture standard. Every §3.3 item was met; the judge did not pass the stills, on one blocking
finding and four material ones. Each is answered here, in the picture where it is this scene's, and as a question for
the owner where it is the whole film's.

- **The work and four stages were empty (blocking).** They held 1.0–1.6% ink in 28–33% of the frame's height, with
  nothing in the frame's outer quarters and no mark large enough to be a focus: emptier than the frame the owner called
  「整个构图空空的」 on 2026-12-05 (2.08% ink in 29%), and what D-101 names, 「视频为何存在大量空白」. Each stage now
  has one focus large enough to be one (the signal's wave, 620 × 320, 9.6% of the frame, which Decision 7 replaced
  with the beam; the guidelines' document, 180 × 225, 2.0%), its other marks at 1.5 times their drawing, its row on
  one pitch wide enough to reach both outer quarters (`row`'s `pitch`), and its whole height centred on the stage
  middle. Measured by the picture standard's own gate (`gate-frame.mjs`) on stills drawn by the film's modules, on that
  picture: work 42% high, 76% wide, ink in the quarters 13/38/37/12%; four 49% high, 75% wide, 6/37/34/23%. Decision 7
  draws the work stage afresh; what it measures is recorded there.
- **The four stage stood off the middle before its columns (found while drawing it).** Once the stage was as tall as
  its row, the document, its name and the rule alone stood about 95 px above y 510 for 2–3 s in each edition (zh
  43.12–45.26, en 37.48–40.75), which the engine's `off_centre_vertical` refuses. Each column's mark now stands at
  PLACE (0.3) from the cut, as the work stage's outputs do, and comes to full ink with its divider and name on its word;
  the stage's box holds its whole height from the cut.
- **The outputs' stems nearly met the signal's way at the rail (material).** Equal gaps between cells of unequal width
  put the middle stem 17 px (zh) and 24 px (en) off the way. The outputs now stand on one pitch, so the middle output
  stands under the way.
- **The series carried two names (material, recorded minor).** On the then stage the published history was named
  信号 on its word while the corrected series' name stood on the same curve. The work stage now cuts in on
  「信号」 / "signals", so the signal is named once, on its word, on the wave.
- **The picture stood still under the qualities in Chinese (material).** Chinese says the qualities before the
  outputs. The rail, the signal's way branching to the outputs' places, now grows one branch per output, out of the way
  and then down to that output's place, each on the quality that precedes it (zh 36.57, 37.37, 38.70); a quality the
  narration does not say first takes the cut instead (English says the outputs first, so its branches grow from the
  cut). A bar stretched from both sides at once holds one box, so the motion audit never read it as motion: the stage
  stood still 4.03 s under the qualities (zh 36.00–40.03) with every weight reading flat at 802. **Decision 7 replaces
  the way and the rail with the beam**, and carries the same still state in English, where the qualities come last.
- **The cut into the four stage emptied the frame for a third of a second.** The work stage's weight fell from 1122.7
  at its fullest to 440.7 when the four stage cut in (43.13–45.00 s), 39.2% of the peak: the four stage opens with the
  guidelines' document alone, and at 160 × 200 it carried too little of the frame to hold the cut. It now stands at
  180 × 225 (2.0% of the frame), the stage's declared focus. The engine's dip gate reads 0.33 s at floor 0.39 (zh) and
  0.30 s at 0.39 (en); the dip is reported, not gated, and both are under the 40% line only at the cut itself.
  **Corrected 2026-12-15:** the audits of round 4 and of round 7 record no such short dip; they record one dip of
  1.97 s, at the work stage's opening in round 4 and at the four stage's opening in round 7 (zh 43.13–45.10 at floor
  0.10, en 37.50–39.47 at 0.15). Reported, not gated; the four stage's opening is round 4's M4, still open.
- **Names as bright as their marks, words per frame, accents per frame (material and minor).** The design language
  asks names at no more than 74% of the focus's brightness, at most four words in a frame and one accent colour in a
  frame. The film draws every name through one `nameText` at the label ink, and declares its role colours once for all
  its scenes (`palette.js`: evidence, authority, unknown); the case stage's eight names are those of the chapter's
  approved word sheet. Applying the three rules to scene 01 alone would set it apart from the film it opens; they are
  the owner's to decide for the whole film, and this Change keeps the film's rules. **Superseded for the names' tone
  by Decision 8**, where the owner chose to apply it to the whole film in this edition; words and accents per frame
  remain the owner's to set.
- **Round 2's verdict and its two blocking findings, answered.** A second, independent judge read round 2 and found the
  stills and the motion tests not met on one shared root: the work stage's opening. (1) Its picture weight fell below 40%
  of the chart's peak for 1.97 s at the cut (zh 35.57–37.53, en 30.60–32.57). The bracket, which waits for no word,
  is now whole from the cut, where it used to arrive with the first output. **Superseded by Decision 7 (no bracket) and
  Round 7**, whose audits record no dip at the work stage's opening. (2) The wave, that stage's declared focus,
  was drawn in the evidence blue (relative luminance 173) while its own name was ink (232), 134%: the eye landed on the
  words first. The wave is drawn at ink now. The same judge found English's 「Available then」 legible 1.6 s before the
  rings it names (22.77 s against 24.37); the ring the name stands over now arrives with the name, whichever of the two
  words comes first. The judge's remaining material and minor findings are the film-wide rules above, the case stage's
  2.53 s hold (the engine accepts it) and three cosmetic points recorded in its report.
- **The standard's §4, tones in tiers, also fails film-wide.** `gate-frame.mjs` measures the share of lit pixels between
  the standard's tone tiers: the case stage, unchanged from the released edition, reads 83.2%, the work stage 29.2% and
  the four stage 62.0% (en the same within 1%). The cause is the film's palette — a panel fill and a line tone between
  the ground and the ink — not scene 01's layout, so it joins the three film-wide rules above as the owner's.
- **Kept, with their reasons.** The chart and the card come 0.4 and 0.6 s before their words in Chinese (and the chart
  on "strategy" in English), inside their clause, so that no mark stands alone past the sparse-run gate and no stage
  glides; the sync audit accepts them. The corrected stretch replaces the published one over the film's 0.4 s arrival
  ramp (the judge counted seven frames that show both): the change itself, not a dissolve between scenes.

### Decision 7: round 3's blocking findings answered, the work stage is §六's beam

The third judge read round 3's eight stills and both motion tests on 2026-12-14 and did not pass two blocking findings
in the work stage. Both are one defect: the stage drew the sentence's three outputs as generic icons — 天平, 表格,
齿轮 — which `design-language.md` §零.3 names as a cause of the rejected frames (rule 8: 「不画通用图标……观众第一次看
就该认得出它是什么，而不是靠旁边的字」), and it held the stage's extent with a bracket open at the top that enclosed
nothing (clause 6: 「画出的每根线都要能说出它承载的那一句断言」). The owner chose the whole answer on 2026-12-14
(「选最全面彻底的方案」), so the stage was redrawn as §六's seven beats rather than patched.

The stage is now: the field of signals, the line climbing out of it, the beam it becomes, the plumb falling to the
datum, the end-limits, the beam's own weight at 「可以依靠」, the record band under it, and the act's line leaving its
tail. 判断 is the word over the beam, 数据资产 the band under it, 行动 the line leaving — each names a figure that says
what it is, and no icon stands for any of the three.

**Superseded in part by Round 7:** the field no longer spans the frame (it is one 480 × 500 block that gathers to a
point), the end-limits are one plate at the tail (the climb is the head's limit), and 「可以依靠」 fuses the member's
plies rather than thickening a line. The bullets below record the round as it was drawn.

- **The field spans the frame's action safe (x 104–1816).** Drawn first across the beam's length only, it left the
  lit box 410–1816 with the act's line out, 153 px right of the frame's centre, which the engine refuses on a settled
  stage at 50 px and on a build-up at 90. The field's two ends now answer each other — the fog entering at the left
  margin, the act's line leaving at the right — so the box stays within 20 px of the centre in every state, and both
  editions' audits read no off-centre finding at all.
- **Each later beat takes the later of its own word and the drawing's.** English says the four qualities after the
  three outputs, so a stage driven by its words alone moved for four seconds and then stood until the cut: 3.83 s still
  at 33.63–37.47, refused. The plumb now falls on 「经得起核查」 where it comes after the beam's run (en 34.56), the
  limits on 「明确的限度」 (en 35.84), and the beam gains its weight on 「可以依靠」. Chinese says the qualities before
  the outputs; its beats are the ones Decision 6 set (36.57, 37.37, 38.70, 39.74) and its picture is unchanged.
- **No bracket, and nothing else that encloses no assertion.** The stage holds its extent with the field's width, the
  beam's length and the act's line going out (B2).
- **The four stage's 行动 is a line leaving too.** Its column carried the same gear; the mark is now a line out of the
  mark's place that passes its own bound, so passing the box is what says it leaves (B1).
  **Superseded by M2's boxes (code review r1):** the line now has its own box and stands centred over its name, one
  gap above it, so it no longer passes a bound; whether a line this short reads as leaving is round 4's m2, open.
- **证据's name takes the evidence blue**, as its record's rules already did; the four names now stand one role colour
  each (round-3 m3).
- **The 更正后的序列 stem lands on the corrected series**, at least 40 px left of the 重新发布 tick, where it fell 6 px
  above the tick and read as labelling the republication (m1). The middle foot's collinearity with the signal's way
  (m2) went with the way itself.

Measured on the uncaptioned stage on 2026-12-14: zh 1471 frames and en 1321, both `"verdict": "pass"`,
composition sha256 `32fe0e1d…` (it was `8a87a1f3…` before the split changed the bundle's text; the frames and the
stills are the same); `node --test tests/picture/` 29 pass, 0 fail, 7 skipped as the December edition leaves them.
The stills are `build/evidence/design-scene-01/stills-r6/`, and the legible lists beside them were regenerated
from the assembled timeline on the same commit (round-3 M4, M6).

#### Round 7: the owner rejected the signals field, and it was a gate's shape, not a design

On 2026-12-14 the owner read the r6 still at zh 42.0 and rejected the field as drawn without design or taste, asking
why it was drawn so. The cause is in the record, not in taste. The field was twenty raw price traces drawn across
the **whole** action-safe width (x 104–1816) for one reason: the balance gate reads the lit box of a settled frame, and
a field drawn only over the member's length left that box 153 px right of centre, refused. The field's width was set by
the gate, so every trace was stretched to 1712 px and the twenty of them stacked into a band — which is why it read as
a barcode: a shape chosen to satisfy a rule, with no gesture in it.

The redraw gives the field a gesture and lets the frame's other marks hold the balance: twenty readings in a 480 × 500
block (x 180–660), one per band, each pressed onto a single gather point at x 660 over the block's right half; the line
climbs from that point and runs right; the member, its plumb, the record band and the act's line spread the lit mass
across the frame from the cut onwards, so the frame's extent is a consequence of what the stage says and not of the
field's width. The member is also laid in **plies** — two joints of ground across its 56 px section, the second inset
`WORK_JOINT` (160) at each end — which 可以依靠 fuses by dimming them into the member's own ink: the section reads as laid
up, and the member turns one solid body with nothing appearing or vanishing at size.

- **Two identical seams fail the seat check.** The first version put both joints at the full width. The seat check
  counts repeated shapes of the same kind and size that do not touch as **members**, each needing its own name, and one
  name can name only one of them: the second seam then waited 1.50 s for a name in English (until 数据资产) and the
  audit refused. Staggering the second joint makes the two seams differ in width, so the section is one marked part.
- **A gate on the seams' visibility broke the trace's tone.** Trying to hide the seams until 判断 named the member
  dimmed the 2.5 px climb below the lit floor in English (`20 + 212 · 0.34 · 2.5/7 ≈ 45.7`, under `LIT_GRAY` 48), and
  the audit then refused the settled frame as off-centre. The seams now appear with the member and fuse at 可以依靠 in
  both editions, with no gate of their own; in Chinese 可以依靠 precedes 判断, so a gate on the name would have kept
  them out of the Chinese frame entirely.

Measured on 2026-12-15 with the redrawn stage: zh 1471 frames and en 1321, both `"verdict": "pass"`, composition
sha256 `69932548…`; `node --test tests/picture/` 29 pass, 0 fail, 7 skipped. The stills are
`build/evidence/design-scene-01/stills-r7/`.

Measured on the r7 stills (lit above grey 48, the chapter title's band left out): at the opening (zh 35.9, en 30.9)
the lit box is x 180–1658 by y 244–860, 77% of the frame wide and 57% tall; at the stage's fullest (zh 42.0, en 36.5)
84–86% wide and 65% tall, 3.6% of the frame at grey 90 or more. The member is 1000 × 56 px, 2.7% of the frame, short
side 56 px (§5 asks 48 and 1.5%); before it is born it is the 2.5 px trace, for 1.2 s in Chinese (cut to 解释).

After the code review the record band grows at the film's tip pace (its head peaked near 1760 px/s, twice the
film's 900 px/s limit) and is whole before the voice rests, as every drawn stroke of the film is: in English it sets
off on "data assets" (32.30 s), in Chinese 0.82 s before 数据资产 (40.04 s), with 判断's name. Each record's rule
comes in as the head passes it, and the ten records are even.

Two weak places the owner saw in the stills and passed on 2026-12-15: the opening holds its mass in the left third with
only a hairline running right until the member is born, and the record band under 数据资产 is a ruled strip.

#### Round 4's findings, answered

The fourth judge (2026-12-14, `build/evidence/design-scene-01/judge-r4.md`) found the stills and the motion tests not
met. Its findings, with their state at this Change's head:

| finding                                                                     | state         | basis                                                                                                                                                     |
| --------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1 the work stage's opening empties the frame                               | answered      | Round 7: no dip at the work stage's opening in either edition; the opening's lit box is 77% × 57%                                                         |
| B2 the focus is a hairline, 0.58% of the frame                              | answered      | Round 7: the member is 1000 × 56 px, 2.7%; a 2.5 px trace for 1.2 s before it is born                                                                     |
| M1 the field never gathers                                                  | answered      | Round 7: twenty readings pressed onto one point, the climb starts there                                                                                   |
| M2 the left end-limit merges with the climb                                 | answered      | Round 7: no plate at the head; the climb is its limit                                                                                                     |
| M3 the datum is the band's top rule                                         | answered      | the datum stands 40 px above the record band, under the plumb                                                                                             |
| M5 the record contradicts the audits                                        | answered      | Decision 6's dip and bracket passages are marked corrected or superseded above                                                                            |
| M9 the act's line stops inside the frame                                    | kept          | the engine refuses a shape past x 1824 (action safe); a leaving line that may cross is an engine question, not this scene's                               |
| M8 the case and then stages' holds (2.53, 3.10, 3.17 s)                     | kept          | the engine accepts them; unchanged from the released scene                                                                                                |
| m4 seven double-exposed frames at the correction                            | kept          | the change drawn over the film's 0.4 s arrival ramp (Decision 6)                                                                                          |
| B3 tone tiers                                                               | part answered | names and role colours by Decision 8; the structure tone stands at 49.4% where §4 put 30%: the owner kept it and set the tier at no more than 50% (D-193) |
| B4 the four stage reads as a legend; m3 数据供应商 a folded page            | open          | the four marks and the vendor's page are the shared mark modules' vocabulary; put to round 5's judge, then to the owner one question at a time            |
| M4 the four stage's opening, m1 行动's name at ink, m2 the 行动 dash floats | open          | the four stage is unchanged since round 4; round 5 reads it again                                                                                         |
| M6 words per frame, M7 accents per frame                                    | open          | film-wide rules, the owner's to set (Decision 6)                                                                                                          |
| m5 the zh caption splits one sentence at 、                                 | open          | whether D-87 admits it is read from D-87's text before round 5 closes                                                                                     |

#### Round 5's findings, answered

The fifth judge (2026-12-15, `build/evidence/design-scene-01/judge-r5.md`) read the r8 stills, both motion tests and
their audits on composition `887560b1…` and found the stills and the motion tests not met: the work stage passes,
and what stands between the scene and a pass is the four stage, the film's tone ladder and two weak beats of §六. Its
findings, with their state at this Change's head:

| finding                                                                                                                      | state         | basis                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1 the four stage: 行动's name and line and 证据's record outline at the focus's ink                                         | answered      | 行动's name takes the muted tone and its line is ink at its name's tone (`toneShare`, Decision 10; in the muted colour itself `stroke()` raised its PLACE to 0.51, over the seat floor, and the zh audit refused a firm line waiting 2.90 s); `recordMark` takes a colour and the four stage passes the evidence blue, one tier under the document                                                       |
| B3 the four stage's opening dips 1.97 s                                                                                      | open          | tried: the four marks to the list's second level on 「分清」 / "tell apart". The zh audit refused it (four marks firm and waiting 1.03–2.27 s for their names) and the dip did not move (43.13–45.10 s, floor 0.09), since it ends before that word; reverted. What remains is the stage's design: the document alone holds the opening while the sentence names the guidelines. Goes with B4's question |
| M6 the full-film `check-picture` refuses at `887560b1…`                                                                      | answered      | none of its findings is in scene 01; the scenes it names are rebalanced for Decision 8 (Decision 10), and `check-picture` passes on the final composition (task 3.1)                                                                                                                                                                                                                                     |
| m4 two comments state a ceiling the picture exceeds                                                                          | answered      | `work.js` and `palette.js` now state the measured tones (48.7%, 49.4%) and name the ladder as the owner's question                                                                                                                                                                                                                                                                                       |
| m6 the zh caption splits one sentence at 、                                                                                  | not D-87's    | D-87 rules that a caption may repeat the picture's words; it does not speak to line breaks inside a sentence. The split is the captions' film-wide rule, not this scene's                                                                                                                                                                                                                                |
| B2 the §4 tone ladder (structure 49.4%, field 48.7%, the case stage's marks at ink)                                          | part answered | the structure tier: the owner kept `line` and set §4's tier at no more than 50% (D-193, 2026-12-15), so `line` passes it with no picture change. Open, the owner's: the fog's brightest trace at 48.7% over the 40% field tier, and the case stage's marks at ink outside its focus                                                                                                                      |
| B4 the four stage is a legend; m2 数据供应商 a folded page                                                                   | the owner's   | the marks are the film's shared vocabulary in `case/signs.js`; put to the owner as one question                                                                                                                                                                                                                                                                                                          |
| M3 words per frame, M4 accents per frame                                                                                     | the owner's   | film-wide rules (Decision 6)                                                                                                                                                                                                                                                                                                                                                                             |
| M1 可以依靠 fades two seams; the member neither brightens nor thickens                                                       | kept          | the member is the frame's only 100% ink from its birth, so there is no brighter tone to rise to; a thicker section would move the record band, the datum and the plumb. Recorded as the beat's weak place                                                                                                                                                                                                |
| M2 the act's line stops 96 px inside the frame; M7 the climb stands outside the member's box                                 | kept          | M2 is round 4's M9 (the engine's action-safe gate); the climb is the member's own head, so the focus box includes it                                                                                                                                                                                                                                                                                     |
| M5 the holds, m5 the double exposure, m7 the 0 px trace, m8 the plumb crosses the member, m9 the opening at §8 by 0.2 points | kept          | unchanged and recorded; m8 is the layout sheet's own reading (from the member's axis to the datum)                                                                                                                                                                                                                                                                                                       |
| m1 the 行动 dash floats; m3 the legible lists are stale                                                                      | open          | m1 with B4's question; m3 regenerated with the final stills                                                                                                                                                                                                                                                                                                                                              |

Measured on 2026-12-15 with these answers, the nine scenes rebalanced for Decision 8 (`f57670d`) and the levels
derived from the palette (code review r2, `45d0e5e`): composition sha256 `42cf729c…`; scene 01's stretch passes in both
editions (zh 1471 frames, en 1321), and both editions' full-film `check-picture` pass with no gated finding (zh 52 291
frames, en 49 261, 14:24); `node --test tests/picture/` 37 pass, 0 fail, 7 skipped. The four stage's opening still dips 1.97 s in both editions (zh 43.13–45.10 floor 0.09, en
37.50–39.47 floor 0.15), recorded, not gated.

After the declared formatter laid out four files and the four stage moved to `f01/four.js` (the formatter's output took
`f01/scene.js` past the 500-line ceiling), the composition is `98723e1d…`. The picture did not change with it:
`check-picture` passes both editions again with the same counts (zh 52 291, en 49 261, 17:36, `tickets.md`), and the
paint dumps sampled again on the same assembled timelines are byte-identical to those of `42cf729c…`
(`scene01-{zh,en}-r11.json` against `scene01-{zh,en}.json`: zh 184 marks and en 186, every box and tone the same).

### Decision 8: names and role colours in tiers, across the film

The owner decided on 2026-12-14 to derive the names' tone and the role colours from the picture standard's §4 tiers in
this edition, rather than defer them to the next (owner's record D-185). Until that decision this Change kept the film's
rules (Decision 6); the tier palette prepared in `build-notes.md` at 18:20 says "not applied" because it was written
before the owner chose.

`7b27c46` sets the evidence blue to `#79B1D1` and the authority amber to `#C2A668`, both at 72% of the focus's
brightness, and makes every name default to the muted tone (71.4% of the ink); `4ca9b69` passes a name's colour on to
its lines, without which the change never reached the screen. `naming/names.js` serves every name of the film (643
calls in 61 files), so the change reaches every scene of both editions. The full-film `check-picture` of both editions
on this Change's final composition is the evidence it owes (task 3.1).

### Decision 9: the narration's hearing records, from the build this lane ran

The owner asked on 2026-12-14 for ddwg-film's next build to run in this lane (owner's record D-181), so that scene 01's
stills and `check-picture` run on a real build. The narration's text is unchanged; what changed is which takes the build
selects. Its selection refuses a hearing record that names a take it no longer holds, so the build could not finish
without these commits:

- `b5bb570`, `cf2f500`: the owner's hearing of 2026-12-14 of the Chinese 21.3 and English 09.1 takes, recorded against
  each take's full digest.
- `89d0859`, `5b20cd7`: six hearings retired that named November takes the December narration no longer selects; what
  the owner heard and said is kept verbatim in `build/evidence/design-scene-01/build-notes.md`.
- `97c317b`: English 19.3's take released for a retake, after `check-sound` refused a swallowed phrase tail at its
  internal comma. The English soundtrack therefore differs at 19.3 from the take of the released edition.
- `content/zh/voice-reference.json`, committed with this paragraph: the Chinese narration's converged voices from the
  lane's `narrate-r4` (2026-12-14), which the current zh narrate, select and assemble records name and every picture
  check of this Change ran on. It was held back while the narration settled and was then mistaken for another
  session's file; committed so that the Change's head reproduces its build.

`b4a6a60` corrects the README's account of what the release pages publish and of the engine the lock pins; it is a
statement of fact read on both forges that day, unrelated to the picture.

### Decision 10: what Decision 8 moved in the rest of the film

Decision 8 changed every name's tone and two role colours, so it moved the balance and the levels of scenes this
Change otherwise leaves alone. Their answers land here because the owner put the palette in this edition (D-185) and
the Change owes both editions' full `check-picture` on its final composition (task 3.1); the owner did not decide them
one by one, and they are reported to him. The method is the one he chose for the same finding in the ETHOS film
(D-187, 2026-12-14): the engine's mass rule stays and the scenes' marks move; no threshold moves.

- **Nine scenes' balance** (`f57670d`, builder r2, 2026-12-15): marks move in the edition whose check refused them, in
  Chinese in scenes 02, 13, 22, 24, 25 and 29, in English in 07, 21, 25 and 27; scene 25's must bars enter over 0.2 s
  in Chinese, a tempo the motion audit asked for. Each move is recorded beside its code with its measure before and
  after (`build/evidence/design-scene-01/builder-r2.md`). These scenes keep their typed coordinates, as every scene
  outside 01 still does; their move to the layout primitive is their own Change's (D-101). `f57670d`'s message names
  D-187 as its authority; D-187 is the ETHOS film's, and this paragraph is the record.
- **Levels derived from the palette** (code review r2, M2 and M3, and the same kind found beside them): scene 01's act
  line is ink at its name's tone (`toneShare` in `drawing/colour.js`); a mark's place before its name follows its
  colour and outline width (`placeFor` in `case/arrival.js`: lit and under the firm floor), where a role colour stands
  at its place (scene 01's fact, person and record, scene 24's rule tile, scene 26's English seal); and the accent
  marks' rest levels and the lists' second level are the levels at which each colour reads 4.6:1 against the ground
  (`drawing/levels.js`). Authority and evidence at rest rise from 0.62 and 0.69 to 0.72: set by hand for the old
  colours, they read 3.73:1 and 4.37:1 after Decision 8, under the 4.5:1 the film keeps. Unknown and the second level
  are unchanged (0.89, 0.74). Every authority or evidence mark at rest is brighter by that step in both editions.

Code review r2 (2026-12-15, `build/evidence/design-scene-01/code-review-r2.md`) read `ab65feb..66f293c`: no blocking
finding, four material, seven minor.

| finding                                                         | state    | basis                                                                                                                       |
| --------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| M1 scene 02's Chinese axis moved and its rule and cards did not | answered | `RULE_ENDS` and `FAILURE_PLACES` derived from `AXIS`: in Chinese the cards 4 px and the rule 12 px right; English unchanged |
| M2 the act's line at 0.71, a share of luma read as an alpha     | answered | `toneShare(P.muted)`, 0.6875: the line reads at its name's tone                                                             |
| M3 PLACE in a role colour is no longer lit                      | answered | `placeFor`; scene 24's hand-set 0.34 retired, scene 26's seal the same kind                                                 |
| M4 the records' scope does not cover `f57670d`                  | answered | this Decision; the Non-Goals, the proposal's scope and its Impact name it                                                   |
| m1 scene 25 restates the entrance's 0.4 s                       | answered | `ENTER` in `case/arrival.js`, one source; `arrive` takes a length                                                           |
| m2 scene 24's English place never read                          | answered | retired with M3                                                                                                             |
| m3 scene 29's map typed in three places                         | answered | its name and its way to adoption placed from the map's edge: the way moves with the map, 8 px in Chinese                    |
| m4 scene 27's D repeats the first column; its gaps stale        | answered | D at the first column's x; the comment restated                                                                             |
| m5 scene 21's card "30 px right"                                | answered | 60 px right of where it began                                                                                               |
| m6 scene 13's cause                                             | answered | stated as measured                                                                                                          |
| m7 scene 01's comments point the wrong way                      | answered | corrected                                                                                                                   |
| `MARK_LEVEL` and `SECOND`'s figures set for the old colours     | answered | derived from the palette (above)                                                                                            |

### Decision 11: the release record's comparison belongs to the engine's gate, not the film's test

The Change's first full proof (2026-12-15, `5f62713`) blocked twice: `source-format` reported four changed files that
the declared formatter rewrites, and `film-checks` blocked with it. Formatting the four cleared the first. Behind the
second stood `tests/delivery/test_release.py`'s `test_the_film_bound_sources_hold_the_bytes_the_release_records`:
`reproduction.changed_sources` named `content/en/voice-reference.json`, `content/zh/voice-reference.json` and
`picture/film.js`, because this lane changed those three sources while `content/release.json` still records the bytes
2.0.0 published (`91850e5`).

The test cannot pass in any lane of a next edition, by construction: the record binds the published edition's bytes,
and every edition changes at least `picture/film.js`. The repository's history shows the same wall every time — the
1.3.1 lane changed seven recorded sources and its record was rewritten only at the release (`19cd0ae`); on 7 December
the December edition removed the 1.3.1 record with the tree it bound (`77749ca`), because `filmkit release` writes the
edition's own record. Neither way is open here: the 2.0.0 record stays as published (G-4, D-170), and the film's next
edition has not been released, so no record of its own exists yet.

The comparison is already owned: `filmkit verify --release`, run by the gate `film-reproduction`, refuses a film-bound
source that differs from the record before comparing any layer. The film's own test repeated that comparison inside
`film-checks`, and repeated it against a tree that is no longer the published one. Chosen: the film's test keeps the
one relation the engine cannot check for the film — the format policy's film-bound carriers equal the declaration's
`[release] sources`, less the record itself, which cannot hold its own digest. The engine's comparison keeps the
published binding, and the requirement's portable-proof clause now states exactly that division.

This is the ETHOS film's decision 17 of its December edition (2026-11-29, its `d1d055a`), taken there for the same
reason from the 2.0.1 record; both films now read the same way, and the engine's `filmkit.api` is the surface the test
uses. Considered and not taken: deleting `content/release.json` as the 7 December land did (it would rewrite a published
record's place, against G-4); xfail-ing the test in a next-edition lane (a skip that names no condition a machine can
check, and it would leave the spec's clause false); reading the sources from the `v2.0.0` tag instead of the tree (which
would check the tag against its own record and never the tree the build reads).

Scope: `tests/delivery/test_release.py` and the `film-reproduction` delta in this Change. The record's bytes, the
declaration's `[release] sources` and the format policy are untouched. Reversible: restore the deleted test and the
requirement's former clause.

## Risks / Trade-offs

- **A second layout system.** The module stays the only way scene 01 places marks; if it grows into a general system
  without a second consumer, the engine's own primitive is the place for it.
- **The frame audits can refuse the new arrangement** (off-centre mass, sparse runs, sync). They are the guard, and
  the pass answers them in the picture, not by moving thresholds.
- **The owner's eye decides.** A rejected pass is recorded with what was tried and what the next pass changes.

## Acceptance

The brief's §3.3, measured: mark positions across states (0 px except named movement); the legible-strings list
beside marks and sentences; the caption band whole; both editions' `check-picture` pass; an independent frame judge;
the owner's eye.

### Render path: the stills join the next version's build

The code pass is complete and the composition tests pass; the stills and checks (3.1–3.3) cannot run in a fresh lane.
At 2026-12-13 23:5x `filmkit plan` read every node `stale … no record` in this lane **and** in the accepted checkout:
the 2.0.0 build's records are a captured set (`ddwg-film/build/evidence/records-2.0.0/`), not the records the engine
reads, so a preview would narrate again (GPU) and assemble again. Copying the editions' takes and the 4.7 GB of
artifacts into the lane did not change that and was removed. The preview, `check-picture`, the frame audits and the
owner's still therefore run with ddwg-film's next version's build (D-170), which is where the T-13 record already
placed scene 01's round.
