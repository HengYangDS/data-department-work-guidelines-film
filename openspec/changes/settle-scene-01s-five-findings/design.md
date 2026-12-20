# Design: settle scene 01's five findings

## Context

Scene 01's stills passed the owner on 2026-12-15 at 07:06 (`「能过」`, D-190); the independent frame judge's round 5
(`build/evidence/design-scene-01/judge-r5.md`) left five findings beside that pass, each with the frame and the number
that shows it. The owner put all five to the next edition in one message on 2026-12-15 at 18:11:41 (`「下版一并处理」`,
D-203). The picture's standards are `picture-standard.md` (§四 tone and §九 words, held beside `design-language.md`
rule 2) and the passed composition is `98723e1d…`, whose paint dumps are `scene01-{zh,en}-r11.json`.

## Goals / Non-Goals

**Goals:** each of the five findings settled by its own measure — the fog's trace, the case stage's marks, the four
stage's opening and its reading, and the film's words and accents per frame put to the owner as his decision. Both
editions' `check-picture` passing on the settled composition, and an independent judge's verdict before the owner's.

**Non-Goals:** the narration's text (approved and published), the engine's gates and thresholds, the release (its own
lane), every other scene's composition, and M3/M4's values, which are the owner's.

## Decisions

### Decision 1: five findings, each with its own measure, and what "settled" means for each

The judge's round 5 states each finding with the frame and the number that shows it; this Change settles each by that
number, not by a further opinion. **B2, the field tier:** the fog's brightest trace reads 48.7% of the focus; the
standard's clause 4 puts the field at 40%, so the trace comes to or under 40% while the fog's shape and place stay.
**B2, the case stage:** its marks are drawn at ink outside the focus; clause 4's two measures (97% of what is at 85%
or more sits inside the focus; nothing outside it reaches 74%) pass on its stills. **B3:** the four stage's first
1.97 s carries no drawn statement; the first mark appears on the word that names it and the stage's opening frame
states its sentence. **B4:** the four stage reads as a legend, as a data vendor's folded page, and its 「行动」 as a
dash; the stage is drawn as its sentence, and 「行动」 leaves as the sentence's own direction. **M3 and M4:** words and
accents per frame are the owner's decisions (Decision 5).

Rests on: the owner's one message of 2026-12-15 18:11:41, `「下版一并处理」` (D-203); `judge-r5.md` and the standard
(`picture-standard.md` §四 and §九, `design-language.md` rule 2).

### Decision 2: the fog comes to the field tier; the structure tier stays where D-193 put it

`line` reads 49.4% of the ink and the owner kept it, setting the structure tier at no more than 50% of the focus
(D-193); this Change does not touch either. The fog is the one element over the 40% field tier, so what changes is the
fog's own brightest trace: its lightest drawn value comes to or under 40% of the focus, by the tone the film already
derives for it rather than by a new colour, and the fog's silhouette, its place and its motion stay as the passed
stills show them. The measure is clause 4's, on both editions' stills of the same stage.

Rests on: `scene01-{zh,en}-r11.json` (the paint dumps of the passed composition `98723e1d…`) for the fog's present
value; `picture/film/scenes/f01/` for where the fog is drawn.

**Measured cost: the motion audit's emptying dip at the work opening.** The motion audit weighs a frame as
Σ min(600, max(4, √area)) × level / 255 over its marks. As twenty strokes the fog was twenty marks (side 284–379 px,
level 58–86) weighing 1 595 at the opening; as one stroke it is one mark (480 × 480, level 86) weighing 161, and the
opening frame weighs 193 (the fog, the climb and the trace at 3 each, 信号 at 25) against the then stage's 1 306–1 556
in the two seconds before the cut. The audit therefore records one emptying dip, the scene's only one: zh
35.57–37.53 s, en 30.60–32.57 s (1.97 s, floor 0.12); round 5 recorded none there because the fog's twenty strokes
carried that weight. It is a recorded notice, not a gate: `check-picture` and `preview` pass with no gated finding,
and task 2.1's Done-when is met on the stills. The dip is put to the owner with M3 and M4; it is not fixed by raising
the fog past the field tier.

### Decision 3: the case stage's marks come inside its focus

The case stage draws its marks at ink while its focus is the price wave, so the marks sit outside the focus at 100%
of it. What changes is where those marks sit and what tone carries them: the marks that name the case belong inside
the focus's frame or take the role tone at 72% where the family already puts them, and nothing outside the focus
reaches 74%. Which of the two each mark takes is the stage's own reading of its sentence; the measure decides whether
the choice holds.

**Applied.** The researcher's person mark and the vendor's page both stood at ink outside the focus, and the beats
their words set off repeated that ink. The researcher takes the authority amber `#C2A668`, the tone the family gives
a person (`authorityColumns`, the four stage's 责任); the vendor's page takes the evidence blue `#79B1D1`, the tone
`recordMark` carries beside a brighter focus and the observed series carries in 01.6; both beats take their mark's
colour. Neither mark moves. On the stills of the settled modules (zh 21.0 s, en 18.5 s, drawn on Skia), the focus is
the price wave: inside the row box 300–1600 × 430–730 lie 2 019 of 2 081 pixels at 85% of ink (97.0%), and the 62
outside are the wave's own stroke at its left edge and lowest point. With the focus box declared to include that
stroke (298–1082 × 430–738), 2 081 of 2 081 lie inside (100%) and the brightest pixel outside reads L 167.5 =
72.1% of ink, the authority amber of the researcher's head; both editions measure the same.

### Decision 4: the four stage is drawn as its sentence — no legend, no folded page, no dash for 「行动」

The four stage states a sentence with four parts; a legend sets four rows beside four marks, a folded page draws a
document as a table, and a dash draws a direction as punctuation. Each is a form borrowed from a document rather than
from the sentence. What replaces them: the stage's focus is the thing the sentence is about, the structure says the
relation (parallel, containing, derived or bounded) by place and tone within 50% of the focus, and 「行动」 leaves as a
stroke that follows the sentence's direction to the frame's action safe, the furthest a stroke may go. The opening (B3)
is decided by the same method: the first mark is on the word that names it.

**Revised 19 December 2026, after the first check refused the crossing.** This design first let 「行动」 cross the
frame's edge, as picture-standard §七 allows. The engine's frame gate refuses any shape point past the action safe
(`ACTION_SAFE` x 1824, `rules/frame.mjs`: `shapes_outside_action_safe`), and that run also carried the composition's
centre 105.6 px off (zh 47.00–48.83). The engine is pinned and not ours to change, and the work stage's leaving line
already ends at the same edge (`WORK_OUT`, `work.js`). So 「行动」 now runs from the block's edge (x 1560) to x 1824 and
the name is centred under the stroke; the guidelines' block, its leaders and the act are drawn so the seat check reads
one named mark. The stills in `build/evidence/settle-scene-01s-five-findings/3-four/after/` are the revised picture.

**Revised again 19 December 2026, after the second check refused the opening's paint count.** The first revision drew
the seven rules in one stroke; with the one guide name that is two firm paints, and the frame audit wants three in
speech (`frame-audit.mjs` `thin_during_speech`: scene paints above 25% alpha; refused zh 43.13–44.90 s, en
37.50–39.43 s). The rules are now two strokes, rows 0–1 and rows 2–6, so the opening stands at three firm paints and
the row every later item name can reach stays inside the mark the guide name names.

**Revised a third time, after the judge's round 6 (19 December 2026) found the act doubled over the leader.** The act
stroke started at the block's edge (x 1560) on top of the top-right leader, and ink at alpha 0.6875 over the line
composited to L 195.4 (84.1% of ink) for 271 px outside the focus, over clause 4's 74% ceiling (L 171.8). The
top-right leader is now the act's first 90 px in the structure line, and the act's ink starts at the leader's square
end (x 1650) with a square end of its own, so the stroke is painted once: on the stills the leader reads L 114.8 and
the act L 164.9 (71.0% of ink), and no pixel outside the focus reaches 74%. The name stays centred at x 1692 under the
stroke.

Open until stills: which of the four parts takes the focus and which relations the structure carries. The stills and
an independent judge's verdict come before the owner (Decision 1's last measure).

### Decision 5: M3 and M4 are the owner's, and this Change does not decide them

Words per frame (M3) and accents per frame (M4) are film-wide and belong to the owner's taste, as the archived Change's
Decision 6 left them. This Change counts them exactly, states what each reading would cost in the picture and in the
narration's timing, and puts the numbers to him once, in the next full report — the same way D-193 was put. No picture
changes for them until he answers, so the stills he sees differ from the passed ones only for B2, B3 and B4.
He answered on 2026-12-20: the film is redrawn to the rules in the next edition; this Change changes no picture for them.

### Measured base: M3 and M4 on the passed composition

Read from the paint dumps of the composition the owner passed (`98723e1d…`, `scene01-{zh,en}-r11.json`, which hold every
mark's colour and every legible string with its first and last second), at the round-5 stills. A string counts when the
still falls within its span; the chapter head is drawn outside the dump and is not counted. Accents are the colours
other than ink, `line` and the row and ground tones (`#1E2932`, `#0F1519`).

| stage (zh / en second) | words zh | words en | accents                              |
| ---------------------- | -------- | -------- | ------------------------------------ |
| case (21.0 / 18.5)     | 8        | 9        | rust                                 |
| then (30.0 / 25.0)     | 5        | 4        | evidence blue, authority amber, rust |
| work (42.0 / 37.2)     | 4        | 4        | evidence blue                        |
| four (48.6 / 43.6)     | 5        | 5        | evidence blue, authority amber       |

**Reconciled with the judge.** The judge's M3 gives one count, nine names, for the case stage at both stills. The zh
still at 21.0 s holds 8: 延伸 enters at 21.3 s and stays to 22.7 s, so the stage's fuller frames carry 9, and the en
still at 18.5 s carries 9. The judge's M4 adds "evidence blue" to the case stage; the dumps hold no evidence-blue mark
before 25.9 s (the then stage), and the still's other second colour is `line` — the dashed backtest frame and the
researcher's connector draw it — which rule 3 does not count as an accent.

§九 allows four words a frame and rule 3 one accent: the case stage is over by four or five words, the then and four
stages by one word and by two and one accents.

### Measured on the rendered build of `98723e1d…`

The pixel measures are read on the lane's whole-film builds of the passed composition (zh
`build/artifacts/film/zh/render-picture/06d852f79f67a068/ddwg-final-picture.mp4`, en
`build/artifacts/film/en/render-picture/23ca8d3812d4a277/ddwg-final-picture.mp4`; 3840×2160, 60 fps, both recorded
under composition `98723e1d…`), each at the round-5 still's second. The film-wide counts are read on the check's own
records of that composition (`build/runtime/work/picture-gates/check-picture/2338ed583e3e82c2/zh` and
`…/bd50d424a83b6f10/en`). The luma is the judge's (0.2126R + 0.7152G + 0.0722B) and the focus is ink `#ECE8DF` at
L 232.2; a threshold is a share of that 232.2, not of the frame's own peak, because the MP4's 4:2:0 encoding lifts the
brightest pixel a few points (to 246 at 1080p and 239 at 4K). Each frame is read twice: downscaled to 1920×1080, the
still size the judge measured, and at native 3840×2160. Accents are the marks painted in a role colour (`#79B1D1`,
`#C2A668`, `#C9785C`) above alpha 0.35, counted on the composition's paint stream at every 1/30 s frame of the
assembled timelines.

| finding                                        | measure                                                                                      | zh                                                                                                                           | en                                                                                                                |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| B2, field: the fog (work stage, 42.0 / 36.5 s) | brightest pixel in the fog, share of the focus                                               | L 115.7 = 49.8% at 1080p; L 116.9 = 50.3% at 4K                                                                              | L 115.5 = 49.8% at 1080p; L 116.9 = 50.3% at 4K                                                                   |
| B2, case stage (21.0 / 18.5 s)                 | pixels at ≥ 85% of the focus (L 197.4) inside the chart-and-card row box, 300–1600 × 430–730 | 1 953 of 4 410 = 44.3% at 1080p; 8 756 of 19 078 = 45.9% at 4K                                                               | 1 953 of 4 410 = 44.3% at 1080p; 8 755 of 19 077 = 45.9% at 4K                                                    |
|                                                | brightest pixel outside the row box                                                          | L 244.2 at 1080p; L 239.1 at 4K                                                                                              | L 244.2 at 1080p; L 238.4 at 4K                                                                                   |
|                                                | pixels at or above 74% of the focus (L 171.8), at 1080p                                      | 5 861                                                                                                                        | 5 965                                                                                                             |
| B3, four stage opening (cut 43.13 / 37.50 s)   | span with no drawn statement: cut to the first name                                          | 2.04 s, to 事实 at 45.17 s (check trace; 2.17 s to 45.3 s in the dump); the check's dip 43.13–45.10 s = 1.97 s at floor 0.10 | 3.13 s, to Facts at 40.63 s (check trace; 3.30 s to 40.8 s in the dump); dip 37.50–39.47 s = 1.97 s at floor 0.16 |
| M3, words per frame (film-wide)                | drawn legible strings at a frame, the caption line left out                                  | max 32 at 263.07 s (scene 05); 37 878 of 52 291 frames (72.4%) over four; scene 01's max 10                                  | max 41 at 337.53 s (scene 07); 36 680 of 49 261 frames (74.5%) over four; scene 01's max 10                       |
| M4, accents per frame (film-wide)              | distinct role colours painted at a frame                                                     | max 3, first at 25.9 s; frames at 0 / 1 / 2 / 3 accents: 10 458 / 22 861 / 13 602 / 5 370; 18 972 (36.3%) over one           | max 3, first at 22.7 s; 0 / 1 / 2 / 3: 9 530 / 21 220 / 13 633 / 4 878; 18 511 (37.6%) over one                   |

M3 counts the check's `label`, `marker`, `chapter` and `title` rows of `texts.tsv`; its `caption` row is the narration
line and is left out, as the judge's count leaves it out. M4 counts a role colour when any mark paints it above alpha
0.35. Both M3 and M4 read the film, not only scene 01: the fog's 49.8–50.3% and the case stage's 44.3–45.9% inside
its focus against clause 4's 97%, and the case stage's brightest pixel outside it at L 239–244 against the 74% ceiling,
are the findings this Change settles.

### M3 and M4 on the settled composition, and the ways out put to the owner

On the settled composition (`492aa57b…`, HEAD `cd9e84f`; the bundle that replaces it, `e9ad5963…` recorded below,
differs only in whitespace) M3 is unchanged from the passed composition: zh max 32 words
at 263.07 s (scene 05), 37 878 of 52 291 frames (72.4%) over four; en max 41 at 337.53 s (scene 07), 36 680 of
49 261 (74.5%) over four; all 29 scenes in both editions hold frames over four; scene 01 max 10 (zh 21.1 s, en
17.9 s), 914 of 1 465 zh frames (62%) and 840 of 1 312 en frames (64%) over four. The excess over four, summed as
words − 4 over frames, is 194 022 word-frames (≈ 6 467 s) zh and 211 492 (≈ 7 050 s) en; scene 01's share is 2 637
(≈ 88 s) zh and 2 250 (≈ 75 s) en. M4 moves slightly in scene 01, where the case stage's person and page now carry
their role tones (task 2.2): zh frames at 0 / 1 / 2 / 3 accents 10 247 / 22 624 / 13 640 / 5 780, so 19 420 (37.1%,
≈ 647 s) over one, the first three-accent frame at 9.07 s; en 9 336 / 21 048 / 13 661 / 5 216, 18 877 (38.3%,
≈ 629 s) over one, the first at 8.30 s; scene 01 holds 860 zh and 743 en frames over one, at most 3.

The ways out put to the owner, each with its cost in the picture and in the narration's timing (no picture changes
for them):

| way out                                                                   | picture                                                                                                                                                                                                                                                                                | narration timing                                                                       |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| keep the film as drawn; record the deviation                              | none; the film stays over §九 and rule 3 film-wide                                                                                                                                                                                                                                     | none                                                                                   |
| set the two rules to the film's practice, as D-193 set the structure tier | none; §九's four words and rule 3's one accent become the film's own: a name per thing named, on its word and kept while the stage lasts; the three role colours                                                                                                                       | none                                                                                   |
| redraw to the rules, next edition                                         | names beyond four leave early or are not drawn (≈ 6 467 s zh / ≈ 7 050 s en of label-time removed; the four stage's last frames, six words, come to four); accents: ≈ 647 s zh / ≈ 629 s en of frames lose a role colour, one accent colour film-wide or the other roles' marks at ink | none                                                                                   |
| rewrite the narration, next edition                                       | names still have to retire: the four stage's sentence alone names five                                                                                                                                                                                                                 | re-recorded; the edition lasts as long as its narration (today zh 1 743 s, en 1 642 s) |

**The owner's answer (2026-12-20).** The owner answered `「选最彻底和干净的」`; asked which way out that named, he
said `「你自己的判断是什么」`. The judgment recorded here: redraw the picture to the rules in the next edition (the
third way out). The two rules, the narration and this Change's picture stay as they are; the redraw belongs to the
next edition's own Change.

### The settled composition and its check

The settled composition is `picture/film.js` sha256
`e9ad596318fa7c36731fbf5be365542389d1777e9212314077405dfcef1c9217` (HEAD `283b1b5`). It differs from the first
settled bundle `492aa57b…` (HEAD `5dd7161`, with the act stroke starting at the leader's end, Decision 4) only in
whitespace: `ethos lane format` rewrapped `picture/film/scenes/f01/four.js` (commit `88ab0cf`) and the bundle was
regenerated with `npm run compose` (commit `283b1b5`); with all whitespace removed the two bundles are equal (374 147
characters). On it `check-picture` passes both editions with no gated finding: zh pass, 52291 frames
(`build/runtime/work/picture-gates/check-picture/6fbcc3e68909c41f/zh/`); en pass, 49261 frames
(`build/runtime/work/picture-gates/check-picture/59d7fec99a7bdab2/en/`); host ticket `check-picture-r6`, exit 0
(`tickets.md`). The motion preview at the same composition passes both editions with no gated finding: zh pass, 1471
frames (ticket `preview-zh-r3`), en pass, 1321 frames (ticket `preview-en-r3`). Each records one emptying dip, the
work opening (zh 35.57–37.53 s, en 30.60–32.57 s, floor 0.12), Decision 2's measured cost; none at the four stage.
The earlier records on `492aa57b…` (`check-picture-r5`, records `53cdc0cf43ed5218/zh` and `76c05b45b91dec15/en`;
`preview-zh-r2`, `preview-en-r2`) and the judge's rounds on it are the same picture.

## Risks / Trade-offs

Every step here is a picture change inside one scene: the composition is rebuilt from the tracked modules, the stills
and the paint dumps are compared before and after, and a step that the owner refuses is reverted on the same lane. The
narration, the release record and the engine are untouched; the release that carries this picture is the next edition's
own lane.
