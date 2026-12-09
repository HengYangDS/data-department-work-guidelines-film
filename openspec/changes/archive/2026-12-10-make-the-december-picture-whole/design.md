# Design

## Context

See `proposal.md` — Why, for the seven reasons the edition's picture check refuses. This design states the constraint
the repair works under and the causes the findings come from.

The narration was approved on 2026-12-06 11:15 (D-119). Every take is keyed on its thought's written text and spoken
digest, so a change to a single character would re-narrate a thought, and a whole segment's retake would move both
editions' runtimes. A script's `anchored_groups` are its thoughts with marks, and the engine fills `utterance_groups`
and `text` from them without the marks (`filmkit.narration.anchors`: "A segment that holds `anchored_groups` has its
`utterance_groups` and `text` filled from them without their marks, so every reader of the narration reads the plain
words as before"). `filled()` also refuses a segment whose `utterance_groups` and `text` are not its marks' plain
text, so every anchor must be added inside an existing thought with that thought's words unchanged: no word inserted,
removed or re-punctuated, and `text` byte-identical after the change.

The gate's still run is "no mark moves faster than 2 px/s and ink changes little, for at least 2.5 s"
(`motion-audit/report.mjs`). Measured against both editions' assembled timelines and their anchors, most of the
findings share one cause: a still run's span lies inside speech that no anchor opens, so no cue exists for a stage to
cut or build on. Chinese 26.2 runs 25.89 s from its first anchor's end to the next anchor with no mark at all, and
27.13 and 27.14 together run 23.13 s.

## Goals / Non-Goals

**Goals:**

- Both editions' `check-picture` return `verdict: "pass"` with no gated finding and no stale exception.
- Every anchor is added inside recorded words and every segment's `text` and take digest stay as they are, so both
  assembled runtimes stay 1696 s (zh) and 1603 s (en).

**Non-Goals:**

- No word of the narration changes; no D-119 approval is reopened.
- No exception is declared in `[[picture.motion.exceptions]]`: an exception records a finding the film's design
  accepts, and none of these is such a finding.
- Passing every unmarked passage of the film: marking all of them would change the picture of 25 segments that no
  gate asks about, and the calm picture is the film's own design. An anchor is added only where a gate finding names
  the span, or where a stage needs a word it does not yet have.
- The picture is no longer proved by parity. `adopt-the-december-edition` hashed 177 frames of each edition and
  required them equal before and after each change; that proof cannot apply to a Change whose purpose is to change
  the picture. Its acceptance is the gate's own verdict on the rebuilt editions, and the edition's review (6.2 of
  the landing Change) is where a viewer judges the picture.
- Thought 25.5's decaying tail, an engine join at filmkit (D-122); the release, the covers and the essentials
  repository's retirement, which follow the edition's review.
- The seven findings the landing Change deferred to this one (unchanged helper duplication, `spanParts` landing one
  step short, `partTimes`' validation, `at()` writing `phraseEnd`), except where one of them moves a scene this
  Change already recomposes. Each is answered in `build/evidence/make-the-december-picture-whole/`.

## Decisions

### Decision 1: the marks are added, the words stay

An anchor names words that are already recorded, so the picture gains a word to cut on and the take, its digest and
the segment's text stay as they are. The alternative — rewriting a clause so a stage has something to cut on — would
re-narrate a thought and move both runtimes, reopening an approval the owner gave on 2026-12-06.

### Decision 2: a still run is answered where its speech is a passage no stage draws

Each still run is answered by anchors inside the passage it names, and by the picture the words ask for:

| Edition | Run                       | Passage                                                                        | What the anchors let the stage draw                          |
| ------- | ------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| zh      | 224.10-227.87 s (3.77)    | 05.1, 「它们是同事之间能够互相依靠的条件」                                     | two people with what each relies on, joined                  |
| en      | 212.80-216.87 s (4.07)    | 05.1, "they are the conditions under which colleagues can rely on one another" | the same                                                     |
| zh      | 1368.93-1394.53 s (25.6)  | 26.2, 「职级和评定等级…培养别人」                                              | growth as four widening reaches: delivery, method, others    |
| en      | 1301.27-1324.43 s (23.17) | 26.2, the same                                                                 | the same                                                     |
| zh      | 1561.30-1583.70 s (22.4)  | 27.13-27.14, 「每个评定等级，也指向下一步…」                                   | a next step from each tier, and the delegated responsibility |
| en      | 1475.80-1498.07 s (22.27) | 27.13-27.14, the same                                                          | the same                                                     |
| zh      | 1608.43-1616.30 s (7.87)  | 28.4, 「要当面告诉本人…」                                                      | decision 3                                                   |
| en      | 1517.37-1525.97 s (8.6)   | 28.4, the same                                                                 | the same                                                     |
| zh      | 1645.07-1654.77 s (9.7)   | 28.8, 「别人已经采用的方法，本人不在时仍然有效的标准」                         | a method in another's hands, a standard that holds           |
| en      | 1554.60-1563.43 s (8.83)  | 28.8, the same                                                                 | the same                                                     |

### Decision 3: 28.4's opening is one decision

Five of the twelve Chinese findings fall in 1607.90-1616.75, one interval in which nothing is drawn but a scale:
`off_centre_builds` and `off_centre_held` at −134.3 px, `thin_lit` and `thin_runs` at 5.1 %, `off_centre_mass` at
−148.9 px, `sync` 「本人」 2.8 s before its clause, and a 7.87 s still. The cause is one cut: `privateStage` opens on
「决策」 at 1607.69, 8.5 s before its anchor 「只有本人」 at 1616.17, and during that interval the thought's own
sentences — 「决策负责人确认评定等级之后，要当面告诉本人这个等级和所依据的记录，并与本人一起梳理下一步」 — are drawn by
nothing.

The stage is therefore composed as two states, cut on the words that name each one:

1. **The confirmation** opens on 「要当面告诉本人」: the decision owner, the member told in person, the tier with the
   records it rests on beside them, and a way onward to the next step. Every mark arrives on its own words, so the
   interval carries motion and ink and stands centred.
2. **Who sees it** opens on 「只有本人」 and keeps today's composition (the scale, the three who see it, the tags, the
   three refusals), with 「本人」 named at its own word rather than at the cut.

The alternative — moving the cut to 「只有本人」 alone — would leave 8.5 s of recorded speech with no picture and
only move the still run, not answer it.

### Decision 4: a cut's opening frame meets the cover floor

`frame sparse_runs 13` at 686.43-687.93 and `frame thin_runs 11` at 581.57-583.57 both read 0.0 %: each is the first
state after a cut, where the stage's first marks are drawn from a ramp that begins on the cut's own word, so the
opening frame holds almost no visible ink. The composition requirement already states the floor ("no thought's
legible marks span under 5 % of the picture 2 s into it"), and the reading is a viewer's: a stage that cuts in must
arrive with its first mark at legible ink, not grow from nothing over the next half second.

Both stages are changed so that the mark their cut's word names stands at its arrival's end from the cut, and the
structure the thought names — the two conflict documents at 13.7, the four projections' gather line at 11.7 — stands
from the same frame. Each is then read by the same gate; the floor is met by the picture, not by the measure.

### Decision 5: a finding within a sampling step is repaired in the picture

The re-record of thought 25.5 moved the timeline: segment 25 grew 0.24 s, every other segment lost 4.9–13.7 ms, so
segment 13 starts 124 ms earlier and segment 28 22.5 ms later. Two findings that this Change's own checks had passed
without then appeared — `mass off_centre_mass 28` at 1619.50–1621.00 s and `motion_pops 13` at 688.87 s — with the
picture unchanged (`composition_sha256` equal in both records). Each had sat one sampling step inside its limit: the
lean at 28 held 1.25 s at a 0.25 s step against the 1.5 s a run must last, and the quiet point at 13.7's schema link
grew over the last tenth of a 0.4 s ramp, about 1.2 frames.

Both are repaired where the picture is drawn, not where it is measured: 28.4's three refusals stand on one row about
the centre (700, 960, 1250, was 555, 960, 1365), so no refusal standing alone or with one other leans the stage past
90 px; and `link` takes a `land` share for its quiet point, a tenth by default and 35 % at 13.7, so the 13 px point
grows over about four frames. Measured after: the lean fell from −107.6 px to −65.3 px, the pop is gone, and the
picture tests stand at 22 pass, 7 skipped, 0 fail (`build/evidence/make-the-december-picture-whole/two-findings-after-the-25.5-retake.md`).

The alternative — leaving them and re-running the check until the sampling grid fell the other way — would have
shipped a stage that leans and a point that snaps, and the next retake would have raised them again.

The row answered one finding and opened another in English: the left refusal's name reaches x 806 there and its
cross 822–844, inside the gear's name "Computed automatically" on the row's baseline, which the Chinese
「连同姓名公布」 does not reach. English therefore sets its row at 700, 1015 and 1300 (Chinese keeps 700, 960 and
1250), so the gear's name starts 14 px clear of that cross and the right name 37 px clear of the centre one's. Two
intermediate placements were measured and dropped: the gear's name a row lower (810) moved the stage's lit box
27.5 px down and the vertical gate read 73.9 px off y 510 against its 50 px (both editions' boxes stood 46.5 px off
before); and a middle at 1000 still left that name's ink 1.1 px inside the cross (`touching_marks` wants 3 px). Both
records then passed — zh `b761863194c79ad8` and en `a1cdc058e7128d95`, no gated finding
(`build/evidence/make-the-december-picture-whole/two-findings-after-the-25.5-retake.md`).

## Risks / Trade-offs

- **A wrong anchor point shifts a label off its words.** The sync gate measures each label against the clause that
  speaks it; running it on both editions after the rebuild is what catches a mark placed on the wrong word.
- **A take is re-narrated by accident.** An edit outside `anchored_groups` would change `text` and its digest. The
  mitigation is a read-back after the build: every thought's take reused, both runtimes 1696 s and 1603 s, and every
  segment's `text` digest equal to the landing Change's.
- **28.4's recomposition answers one gate and opens another** (a new still, a new thin run, an off-centre stage). The
  whole edition's check is the acceptance, not the five findings it started from; the recomposed stage is read by
  every audit that reads any stage.
- **A cut moved for cover breaks the word that names the incoming stage.** The stage-cut rule in
  `filmkit/picture/gates.py` and the sync audit both read the cut, so a cut moved to another word of its thought is
  allowed only so long as its first mark is named by that word.
- **The picture is changed with no independent picture proof.** The paint trace proved parity, not quality. The
  edition's review by a viewer is the remaining check, and it runs after both gates pass.
