# Design: redraw the picture shot by shot

## Context

The settled composition is `dev` at `63b461f` (filmkit 0.49.1): the picture before the first redraw. On it the archived
`settle-scene-01s-five-findings` Change measured M3 and M4: zh 37 878 of 52 291 frames (72.4%) over four names, at
most 32 at 263.07 s; en 36 680 of 49 261 (74.5%) over four, at most 41 at 337.53 s; zh 19 420 frames (37.1%) and en
18 877 (38.3%) over one accent colour; all 29 scenes of both editions over both.

The Change `redraw-the-picture-to-the-two-rules` redrew that picture to the two rules by a name budget laid over the
same boards. It passed the gates and the judge but the owner rejected the result (2026-12-24): names had been dropped
(62 zh, 68 en phrases never drawn), replaced by counts (scene 12's four sources of bias as four rings, scene 13's
eight conditions as eight ticks), or removed (scene 11's 委托范围, scene 22's unspoken state names, English scene 23's
page pointer), and marks remained without their names behind faint recall rows. His words: 「逐句分镜重画」.

The narration is fixed: 29 scenes; 206 spoken sentences in each edition (`build/evidence/redraw-the-picture-shot-by-shot/sentences-{zh,en}.json`); 103 stage functions.

## Goals / Non-Goals

**Goals:** every spoken sentence has its own shot that reads by itself: every mark on screen is named while it shows,
no mark or name carries over from another sentence, and no sentence's content is dropped; every frame still draws at
most four names and paints at most one role colour; the narration, timing and lengths are unchanged; both editions
pass `check-picture`, the motion preview, a name-coverage check and an independent judge.

**Non-Goals:** the wording of the two rules; the narration and cast; filmkit; the release; the branch of the first
redraw; reusing its budget.

## Decisions

### Decision 1: a shot is one spoken sentence

A shot begins on the first word of a sentence and ends before the first word of the next, the sentence being what the
spoken script closes with `。！？` (`.!?` in English); the caption lines are its clauses and mark the words the shot
turns on. A sentence that names more than four things is carried by successive sub-shots on its own words: each
sub-shot is complete in the sense of Decision 2 and holds at most four names; the sentence is not cut short. The
temporal cut is on a word the sentence names, as the film's stages already cut.

### Decision 2: one complete picture, no residue, no count standing for a name

Within a shot every mark that means something is named while it is on screen: its name arrives on its word, and its
mark with it; when the words move on, the mark and its name leave together. Nothing of an earlier shot is drawn again
unless this shot names it again. There is no eviction by a count, no name replaced by a ring, a tick or a dot, and no
faint row recalling a name that has left. If the sentence counts things, the count (a word of the sentence) is the
name of the marks it counts. A name the settled scene carried over from the sentence of the scene before (the case's
recap) stands in that earlier scene's shot, not in this scene's.

### Decision 3: content is kept and checked

The names the settled composition drew in a scene (texts.tsv rows of role label, chapter and title, the two tags left
out) are the catalogue of that scene. Every catalogue name is drawn in a shot of the sentence that says it (where that
sentence stands in another scene, in that scene's shot), and every
word of the narration that the old picture drew as a name is drawn; the coverage check reports names missing and
phrases drawn only in part, and both must read zero before a scene is done. A name removed on purpose is removed only by
the owner's word and recorded here.

### Decision 4: shot vocabulary

A shot is composed beside its siblings, from the film's own marks (`tile`, `documentMark`, `personMark`, `recordMark`,
`gearMark`, `tableMark`, `link`, `cross`, `check`, `force` and the rest) and one of a few structures: a title with up
to three named marks; a row of up to four named tiles; two sides joined by a way; a short sequence. No structure is
kept as a board across sentences: each sentence's shot builds what it needs and leaves. A shared helper draws a shot's
arrival and departure together with its marks' names, so a shot cannot leave a mark behind. Surveyed before building
(`tool-survey "sentence shot timing helper"`): no installed tool maps a segment's sentences to words or gates a shot
on the film's stage cut, so the helper is `picture/film/timing/shots.js`.

### Decision 5: the review asks the question the count does not

The gates (M3, M4, check-picture, preview) check the counts; they do not check whether a shot is complete. The
independent judge is asked, for each shot, whether every mark has its name and whether the sentence's content is all
there, as well as whether the shot says the sentence; the owner sees the stills. The settled Change's judge question
("does the sentence read") alone is not the acceptance of this Change.

## Risks / Trade-offs

- **Short shots.** A sentence can last under a second (zh min 0.99 s); a shot must be readable at its own length, and a picture that carries too much fails the engine's motion and sync gates.
- **Sub-shots.** A sentence that names more than four things needs sub-shots on its own words; where the words come fast the sub-shot stays simple, showing only the marks those words name, never a board with unnamed rest.
- **Much more drawing code.** The 103 stage functions become about 206 shots in each edition; a scene is finished and
  checked before the next begins, so no scene mixes the old board and the new shots.
- **Acceptance is not fully automatic.** Name coverage and partial phrases are checked by script; "every mark is named and nothing is missing" is checked by an independent judge and the owner, who may see what programmatic checks do not.
