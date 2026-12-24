## Context

The trial's chapter is segments 05, 06 and 07: 05 the four boundaries, 06 the stop rule and the case's stop, 07
form follows risk with its seven stages. At `v2.0.0` the chapter is eight files holding 1,392 non-blank lines (70 a
thought for its 20 thoughts): `f05/scene.js`, `f06/scene.js`, `f07/scene.js` and `f07/{weights,levels,review,
case-level,six}.js`. The engine's declared form (`filmkit/layout`, the Change `declare-scenes-and-place-them`) gives
one tree per stage, placed by `yoga` or `kiwi`, drawn by the film's own drawing helpers inside the kinds.

## Goals / Non-Goals

**Goals:** the same chapter, its words, anchors, marks and relations, declared once and placed by either placer;
every stage of 05, 06 and 07 drawn from its declaration in both editions; the film's picture gates, name rules and
review floors run on the declared chapter with no exclusion, override or edit.

**Non-Goals:** the other scenes (they stay hand-written); a pixel floor; choosing the placer; changing any script,
voice or gate.

## Decisions

**One file of kinds.** `declared/kinds.js` holds every mark the chapter uses, each `measure` from the film's own
wrappers (`wrapName`, `growTexts`, `blockHeight`) and `draw` through the film's own helpers (`nameText`, `builtNote`,
`builtRule`, `refusedName`, the sign and form drawers, `link`). Leaf kinds multiply their `alpha` by the stage's `q`.
Groups only arrange: they carry no box and draw nothing. Marks that draw from others by id take a zero box: `rails`
(a frame around the marks it names, a tick per name), `track` (a line across the marks it names, broken in a gap),
`way` (the film's link between two placed marks), `divider` (a rule across the frame's axis).

**The trees.** Each stage's root is a column centred on the frame's axis at `y: "centre"`; rows and columns carry the
gaps and aligns the hand-written scenes kept as numbers. Where the hand-written scene placed a name by a coordinate
(force bar 30 px left of its name, notes in a column 310 px right of the names, level rows whose names, what and
must columns start at fixed x), the declaration states the same relation: a cell width on the name, a gap between
the columns. Rails and dividers keep the width the hand-written scenes gave them, and some gaps and cell widths
are computed from the old scenes' x values (for example the review row's left edge or the case's card-to-tile gap).
The declaration therefore types no x or y, but does state widths and gaps as numbers: that is a departure from
decision 6's "it types no x, y, width or height" and is recorded as a finding for the trial.

**Stage cuts.** Scene 05 cuts between its two stages at `crossingAt`; scene 06 between its three at
`L(result, at(s, "researcher"))` and `affected`; scene 07 between its seven at `form`, `levels`, `review`,
`lowCallCut(s)`, `this-task` and `saidAt(s, "six", L("边界", "boundaries"))`. The engine turns the cut times into
`stageIn`/`stageOut` as the hand-written scenes did.

**Scene 07's seven stages.** `declared/ch07-risk.js` (weights, form, levels, review) and `declared/ch07-case.js`
(low call, the case's level, the six boundaries) return each stage as a tree: weights (three rows between rails,
each a force bar, a name and its notes); form (three documents on one baseline, the title and the duty note);
levels (three rows of name, what and must rule, between rails, a divider between rows); review (title, read row,
refused name, who row, cannot row, checks row, replace-note, between rails); low call (record and refused plate on
one row, the rule of five under them, between rails); the case's level (the backtest card, the two level tiles with
their reasons and not-high reasons, two ways with a cross on the way to high risk); the six boundaries (heading,
six boxed names in two rows of three, a line with its must bar across the four checkpoints, each a dot and its
note).

**What differs from the hand-written layout, by the declared form:** blocks are centred on the axis and stacked by
their content's height, so positions move with the text instead of sitting at typed y (the four things' rows, the
levels' row pitch, the case's card and tiles); the six boundaries' English glide (`SIX_AWAY`) is not declared, the
layout centre holding the stage; the way's turn sits at its route's midpoint rather than at a typed x. The picture
is to be judged against `v2.0.0` by reading and by PSNR, not by equality.

**The placer under trial.** `declared/placer.js` reads `window.__placer` when the frame comparison sets it and
otherwise returns `"yoga"`; the same declaration and the same kinds draw with either. The frame comparison runs the
engine's picture draw twice at the same instants as `v2.0.0`, once per placer, and compares each against the
release picture (lowest luma PSNR and the frames where it is lowest), the owner judging the frames beside the
release.

**Lines a thought needs.** Non-blank lines of the chapter's declaration (`scenes/f05/scene.js`, `f06/scene.js`,
`f07/scene.js`, `declared/build.js`, `declared/ch07-risk.js`, `declared/ch07-case.js`, `declared/placer.js`) and of
the kinds the film adds (`declared/kinds.js`), over the chapter's 20 thoughts, against the 1,392 lines (70 a thought)
at `v2.0.0`. At `fe66a42` the declaration holds 1,679 non-blank lines (84 a thought): 05 263, 06 360, 07 29,
`build.js` 8, `ch07-risk.js` 284, `ch07-case.js` 271, `placer.js` 3, `kinds.js` 461.

**The pin.** The trial runs on the engine Change's lane by path in `pyproject.toml` and `uv.lock`. The engine
release that carries the declared form is cut only after the owner's choice; the final commit pins its tag and
`tests/test_film.py::test_the_engine_is_the_release_the_lock_pins` passes again. The unchosen placer then leaves
the engine and this film's dependencies.

## Risks / Trade-offs

- The declaration makes the kinds file general for the film; the chapter measure counts all of it once.
- A declared stage's picture differs from `v2.0.0` wherever the hand-set layout typed a position; the owner judges
  whether the declared chapter reads as well.
- The provisional path pin leaves one film test red by design until the engine release is pinned.

## Migration

The hand-written chapter stays in Git history; no other scene, script or gate changes. After the trial the chosen
placer stays in the engine and the declared form stays as an addition; films may declare scenes one at a time.
