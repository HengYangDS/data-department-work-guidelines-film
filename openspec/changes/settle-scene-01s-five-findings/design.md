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

### Decision 3: the case stage's marks come inside its focus

The case stage draws its marks at ink while its focus is the price wave, so the marks sit outside the focus at 100%
of it. What changes is where those marks sit and what tone carries them: the marks that name the case belong inside
the focus's frame or take the role tone at 72% where the family already puts them, and nothing outside the focus
reaches 74%. Which of the two each mark takes is the stage's own reading of its sentence; the measure decides whether
the choice holds.

### Decision 4: the four stage is drawn as its sentence — no legend, no folded page, no dash for 「行动」

The four stage states a sentence with four parts; a legend sets four rows beside four marks, a folded page draws a
document as a table, and a dash draws a direction as punctuation. Each is a form borrowed from a document rather than
from the sentence. What replaces them: the stage's focus is the thing the sentence is about, the structure says the
relation (parallel, containing, derived or bounded) by place and tone within 50% of the focus, and 「行动」 leaves as a
stroke that follows the sentence's direction and may cross the frame's edge, as the standard's §六 already allows for
an output that leaves the frame. The opening (B3) is decided by the same method: the first mark is on the word that
names it.

Open until stills: which of the four parts takes the focus and which relations the structure carries. The stills and
an independent judge's verdict come before the owner (Decision 1's last measure).

### Decision 5: M3 and M4 are the owner's, and this Change does not decide them

Words per frame (M3) and accents per frame (M4) are film-wide and belong to the owner's taste, as the archived Change's
Decision 6 left them. This Change counts them exactly, states what each reading would cost in the picture and in the
narration's timing, and puts the numbers to him once, in the next full report — the same way D-193 was put. No picture
changes for them until he answers, so the stills he sees differ from the passed ones only for B2, B3 and B4.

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
stages by one word and by two and one accents. The pixel measures — the fog's lightest trace, the case stage's pixels at
85% of the focus and the four stage's opening — need rendered frames and are read from the whole-film build of this
lane's composition.

## Risks / Trade-offs

Every step here is a picture change inside one scene: the composition is rebuilt from the tracked modules, the stills
and the paint dumps are compared before and after, and a step that the owner refuses is reverted on the same lane. The
narration, the release record and the engine are untouched; the release that carries this picture is the next edition's
own lane.
