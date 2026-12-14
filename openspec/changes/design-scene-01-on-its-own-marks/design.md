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

- The other 28 scenes; the narration; the engine's checks and thresholds; the release.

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
`thenStage` places every name and open place through it at the film's one `NAME_GAP` (`naming/names.js`), and the
scene's three local copies of that gap are gone. `caseStage` places its chart and card as one row, the card's foot on
the chart's axis, and attaches the chart's title, 更正, 重新发布 and 看上去很好 the same way.

What stays in the draw calls is each glyph's anchor inside the box the layout gave it — a person's head under its
box's top, a balance's beam, a gear's hub — since the mark modules draw from an anchor, not from a box. No mark is
placed by a typed coordinate; moving those anchors into the mark modules belongs to the modules, which every scene
shares, and is outside this Change.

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
was tried and refused: in Chinese the stage stood 2.7 s with nothing lit before 「六条边界」. This is the only change
outside scene 01, in its own commit; the other scenes stay a non-goal.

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
- **Names as bright as their marks, words per frame, accents per frame (material and minor).** The design language
  asks names at no more than 74% of the focus's brightness, at most four words in a frame and one accent colour in a
  frame. The film draws every name through one `nameText` at the label ink, and declares its role colours once for all
  its scenes (`palette.js`: evidence, authority, unknown); the case stage's eight names are those of the chapter's
  approved word sheet. Applying the three rules to scene 01 alone would set it apart from the film it opens; they are
  the owner's to decide for the whole film, and this Change keeps the film's rules.
- **Round 2's verdict and its two blocking findings, answered.** A second, independent judge read round 2 and found the
  stills and the motion tests not met on one shared root: the work stage's opening. (1) Its picture weight fell below 40%
  of the chart's peak for 1.97 s at the cut (zh 35.57–37.53, en 30.60–32.57). The bracket, which waits for no word,
  is now whole from the cut, where it used to arrive with the first output. (2) The wave, that stage's declared focus,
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

Known weaknesses of the r7 frame, for the owner's eye rather than the gates: the stage's opening holds its mass in the
left third and only a hairline runs right until 解释, and the record band under 数据资产 is eleven even cells, which can
read as a ruled strip.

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
