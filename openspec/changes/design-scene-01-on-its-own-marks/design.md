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
