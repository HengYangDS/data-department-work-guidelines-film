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

**The choice.** On 2026-12-25 17:48:57 CST the owner delegated the placer choice to the agent
(「按照你认为的最佳选择，并给出原因」). The placer kept is `kiwi`. Both placers drew the same chapter: the luma
PSNR between their draws is at least 65.66 dB (zh) and 67.11 dB (en), the lowest PSNR against the release and the
frames where it is lowest are the same (zh 19.15 dB at 356.000–356.400 s; en 18.79 dB at 338.017–339.133 s), and
the gates' 18 zh and 19 en gated findings are the same list under each, all against the declaration. The choice
therefore rests on the engine: `kiwi` is plain JavaScript (`@lume/kiwi` 0.4.4, 196 KB, `layout/kiwi.js` 70 lines)
where `yoga-layout` 3.2.1 embeds its Wasm in base64 (296 KB) and needs the engine's own base64 decoder and the
composer's subpath resolution (`layout/yoga.js` 104 lines). The unchosen `yoga` leaves the engine and this film's
dependencies.

**Lines a thought needs.** Non-blank lines of the chapter's declaration (`scenes/f05/scene.js`, `f06/scene.js`,
`f07/scene.js`, `declared/build.js`, `declared/ch07-risk.js`, `declared/ch07-case.js`, `declared/placer.js`) and of
the kinds the film adds (`declared/kinds.js`), over the chapter's 20 thoughts, against the 1,392 lines (70 a thought)
at `v2.0.0`. At `fe66a42` the declaration holds 1,679 non-blank lines (84 a thought): 05 263, 06 360, 07 29,
`build.js` 8, `ch07-risk.js` 284, `ch07-case.js` 271, `placer.js` 3, `kinds.js` 461.
After the lane formatter's output at `2824433` the same files hold 2,002 non-blank lines (100 a thought): 05 263, 06 382,
07 29, `build.js` 9, `ch07-risk.js` 428, `ch07-case.js` 361, `placer.js` 3, `kinds.js` 527.

**The pin.** The trial ran on the engine Change's lane by path in `pyproject.toml` and `uv.lock`. The engine
release that carries the declared form is v0.53.0 (tag `v0.53.0`, commit `df2e7f6d`, cut on 2026-12-26 after the
owner's choice); commit `1f50ac4` pins its tag in `pyproject.toml` and `uv.lock`, drops `yoga-layout` from
`package.json` and `package-lock.json`, and sets `declared/placer.js`'s default to `"kiwi"`.
`tests/test_film.py::test_the_engine_is_the_release_the_lock_pins` passes and `mise run check` passes (ticket
33906: npm test 35 pass, 7 skipped, 0 fail; pytest 15 passed). The unchosen placer left the engine in 0.53.0 (engine
Change `keep-the-constraint-solver`) and left this film's dependencies in `1f50ac4`.

## Findings

**The gates pass unaided.** `filmkit build check-picture:zh check-picture:en` on the declared chapter at `d2d9a66`
(engine `bebf3d1d`, `FILMKIT_PLACER=kiwi`, ticket 93209) passes both editions: 52,291 frames checked in zh and 49,261
in en, 0 gated findings. The gate's recorded findings stand as recorded: 22 zh (18 sync held over, 4 wrapped-label
exceptions `film.toml` declares) and 15 en (9 held over, 6 wrapped). No gate was excluded, overridden or edited, and
no script, voice or other scene changed. The reports are in `build/evidence/editions/{zh,en}/check-picture/` (local).

**The runs.** The first run, under `yoga` and again under `FILMKIT_PLACER=kiwi` (engine `bebf3d1d`, 2026-12-25),
refused both editions: 18 gated findings in zh and 19 in en, the same list under each placer. The two reports
differed only in one English mark box at 367.766 s (1 px wider on the right under kiwi); their composition, timeline
and frames-checked hashes agreed. Every finding was therefore recorded against the declaration, none against the
placer; the records are in `build/evidence/declare-the-boundaries-chapter/gates-yoga/` and `gates-kiwi/` (local).
Six more runs followed, each fixing the declaration and running the gates again (ledger in
`filmkit build/evidence/declare-the-boundaries-chapter/tickets.md`): 54370 zh 8, en 13; 28593 zh 14, en 18 (the rails
drawn as two strokes each waited for a name; drawn together again); 25156 zh 5, en 7; 72456 zh 2, en 3 (07's ink drop
and mass both editions); 93209 pass. The first run's findings are kept below as the record of what the trial had to
answer.

**Six-boundary notes centred on the column's left edge** (first run: `declared/kinds.js` `phrase`, `ch07-case.js`
`noteOf`; zh overlap `对象和成功条件|重新核对事实、方案和权限` at 402.77 s and label spacing 15.4 px at 406.53 s; en
overlaps at 381.83 s and 383.6 s, crammed lines 382.93–388.23 s). Answered: a `centred` phrase takes `align: "center"`
unless told otherwise, so each line centres on the box's centre (`71c857f`).

**Six-boundary dot before its note** (first run: en sync seat 07.11 at 381.90 s, the dot arriving at the `recheck`
anchor and its note 0.90 s later). Answered: each dot arrives on its note's first words (`noteStart`, `sixStage`;
`71c857f`).

**Weights and levels dividers before their row names** (first run: zh 07.1 at 304.67 s lags 1.60 s and 3.70 s, 07.3 at
319.10 s lags 1.17 s and 9.70 s; en 07.1 at 291.60 s lags 1.77 s and 3.87 s, 07.3 at 305.67 s lags 1.20 s and 8.53 s).
Answered: the weights table's dividers hold a place alpha from the stage's opening (`ruleInk`, 0.17 in ink, 0.31
drawn, under the firm floor); the levels table's rules are one stroke touching the rails at full ink from the opening,
one mark with the rails and the heading, as the hand-written scene drew them (`edd8325`, `930a072`, `d2d9a66`).

**The case's card before its name in English** (first run: en sync seat 06.2 at 277.23 s, lag 1.50 s). Answered: in
English the result card stands 0.42 s before "The result", inside the seat limit, and the held row follows `held`
0.15 s sooner (`edd8325`, `8625247`, `930a072`).

**The stop rule's board has no rails** (first run: the board thin and off centre over zh 276.23–280.93 s and en
265.80–269.67 s). Answered: the board stands in rails again, with a tick at the axis (`71ae036`); the rule stage takes
an unpainted leading space and a tighter stack, its gears stand closer to the stopped step, and its only stage is
centred (`edd8325`, `8625247`, `930a072`).

**The stop rule's up link ends in its word** and **the case's held link crosses the held name** (first run: up link
touching `上报` / `Escalate`; held link through `暂不把它写进` / `Held back`). Answered: the up link ends 14 px above
its word, and the held way runs along the card's foot and turns down the document's centre, clear of the held name
(`71ae036`).

**The high-risk what column under the divider's axis** (first run: zh ragged columns 07, 347.73–356.43 s, the
what lines' centres −30.2, −17.8 and −5.5 px off the divider's axis). Answered: the level columns are fixed cell
widths and the what column stands left of the axis (`edd8325`).

**A scene 07 stroke loses ink** (first run: zh detail ink drop 07 at 386.68 s, 759 of 2,257 px; en at 368.20 s, 754 of
2,282 px). Answered: the cause was the standard level's tile fading its grey outline under the gold stroke it was
trading with: the outline now stays under the ink and gold strokes for good (`d2d9a66`).

**Mass off centre** (first run: zh 06 298.50–300.75 s (−120.2 px), 07 391.50–397.50 s (96.5 px), 401.25–406.75 s
(−105.3 px); en 06 285.75–287.25 s (−99.0 px), 07 365.25–368.00 s (−237.7 px), 383.75–385.75 s (−92.1 px)).
Answered: 06's rule stage stands lower and centred (`8625247`, `930a072`); 07's levels table draws its rules at full
ink with the rails from the opening, so the frame keeps its weight while the first row builds at the left
(`d2d9a66`); 07's standard-level tile stands with its reasons from the stage's cut, its name and gold on the word
(`d2d9a66`); the later runs' worst offsets were zh −60.5 px, en −65.8 px (the levels openings) and en −114.0 px for
0.5 s (the case's card before its second reason arrives).

**Frames against the release (`v2.0.0`)** (record: `build/evidence/declare-the-boundaries-chapter/frames-vs-release-final/`,
drawn at the committed declaration `d2d9a66` with `FILMKIT_PLACER=kiwi`, host ticket 83403). The declared chapter was
drawn once per edition at the instants where the lane's chapter span and the release's overlap: zh frames
13471–24541 (224.517–409.017 s, 11,071 frames; lane `[223.944, 409.025)`, release `[224.512, 409.62)`); en frames
12871–23351 (214.517–389.183 s, 10,481 frames; lane `[214.514, 389.193)`, release `[214.207, 389.336)`). The draw was
the engine's native canvas at 60 fps, keyframe group 120, band rows 1890–1990 (zh) and 1896–1968 (en), with the
engine's encoder settings; each draw was compared frame by frame with the release frame at the same instant (ffmpeg
`psnr`, luma). The lane's narration is the December state, so the two chapters start 0.57 s apart in zh and 0.31 s
apart in en; at the lowest frames both pictures hold a still frame, so their value is the layout alone.

Lowest luma PSNR: zh 19.23 dB at frames 7891–7914 (356.017–356.400 s, 24 held frames, scene 07 levels); en 18.79 dB at
frames 7401–7478 (337.850–339.133 s, 78 held frames, scene 07 levels). Per scene: zh 05 21.08 dB at 264.100 s, 06
22.72 dB at 296.483 s, 07 19.23 dB at 356.017 s; en 05 19.73 dB at 252.550 s, 06 21.62 dB at 264.517 s, 07 18.79 dB
at 337.850 s. Across the compared instants the median is 24.47 dB (zh) and 24.08 dB (en), the mean 24.77 dB (zh) and
24.30 dB (en), and no frame reaches 40 dB: the declared layout stacks blocks by content height and centres them on the
axis, so the blocks sit lower and inward of the release's typed positions. The lowest frames, beside the release
frame, are in the session folder `build/evidence/declare-the-boundaries-chapter/frames-vs-release-final/`:
`zh-356_017-beside.png`, `en-337_850-beside.png` and the per-scene lowest `zh-264_100-beside.png`,
`zh-296_483-beside.png`, `en-252_550-beside.png`, `en-264_517-beside.png`, with each instant's two frames also as
separate pictures. The first comparison under both placers at the round-1 declaration is kept at
`frames-vs-release/`.

## Risks / Trade-offs

- The declaration makes the kinds file general for the film; the chapter measure counts all of it once.
- A declared stage's picture differs from `v2.0.0` wherever the hand-set layout typed a position; the owner judges
  whether the declared chapter reads as well.
- The owner judged the chosen placer by delegating the choice (D-269, 2026-12-25 17:48:57 CST, 「按照你认为的最佳选择，并给出原因」)
  and on 2026-12-26 said 「继续」 to finish the gates, records, the Yoga removal, the 0.53.0 release and this film's
  pin. The lowest frames beside the release picture are in `build/evidence/declare-the-boundaries-chapter/frames-vs-release-final/`.

## Migration

The hand-written chapter stays in Git history; no other scene, script or gate changes. After the trial the chosen
placer stays in the engine and the declared form stays as an addition; films may declare scenes one at a time.
