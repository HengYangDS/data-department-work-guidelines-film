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

**The pin.** The trial runs on the engine Change's lane by path in `pyproject.toml` and `uv.lock`. The engine
release that carries the declared form is cut only after the owner's choice; the final commit pins its tag and
`tests/test_film.py::test_the_engine_is_the_release_the_lock_pins` passes again. The unchosen placer then leaves
the engine and this film's dependencies.

## Findings

The film's picture gates ran on the declared chapter with the gates as they stand: `filmkit build
check-picture:zh check-picture:en` under `yoga` and again under `FILMKIT_PLACER=kiwi` (engine `bebf3d1d`, 2026-12-25).
Both editions refused under both placers: 18 gated findings in zh and 19 in en, the same list under each placer. The
two runs' reports are identical except one English mark box at 367.766 s (1 px wider on the right under kiwi), and
their composition, timeline and frames-checked hashes agree. Every finding is therefore recorded against the
declaration; none against the placer. The records and reports are kept in
`build/evidence/declare-the-boundaries-chapter/gates-yoga/` and `gates-kiwi/` (local). The gate's recorded findings
(22 zh, 15 en: sync held over and the wrapping exceptions `film.toml` declares) stand as recorded and are not
repeated here.

**Six-boundary notes centred on the column's left edge** (declaration: `declared/kinds.js` `phrase`,
`declared/ch07-case.js` `noteOf`). `phrase` takes x from `align` (default `"left"`, the box's left edge) and passes
`centred: true` to `builtNote`, which centres each line on x; the note is therefore centred on the box's left edge,
while `linedPhrase` (en note 0) centres on the box's centre. zh: overlap `对象和成功条件|重新核对事实、方案和权限`
at 402.77 s; label spacing `结束时核验`/`中断时留下交接` 15.4 px (0.62 em) at 406.53 s. en: overlaps
`align its subject|recheck facts, ` at 381.83 s, `condition |at material decisions ` and
`at the start|at material decisions ` at 383.6 s; crammed lines at 382.93–388.23 s (2 px clear).

**Six-boundary dot before its note** (declaration: `declared/ch07-case.js` `sixStage`). en sync seat 07.11 at
381.90 s: the second dot arrives at the `recheck` anchor (381.89 s) and its note's first part joins 0.90 s later
(382.80 s).

**Weights and levels dividers before their row names** (declaration: `declared/ch07-risk.js` `weightsStage`,
`levelsStage`). The dividers take `alpha: lead` (the stage's opening word) while the row names arrive on their own
anchors. zh sync seats: 07.1 at 304.67 s, lags 1.60 s and 3.70 s; 07.3 at 319.10 s, lags 1.17 s and 9.70 s. en:
07.1 at 291.60 s, lags 1.77 s and 3.87 s; 07.3 at 305.67 s, lags 1.20 s and 8.53 s. At `v2.0.0` the same rules were
raw strokes the mark trace does not see; the declared `divider` kind is a traced mark, so the same timing now reads
as a seat.

**The case's card before its name in English** (declaration: `scenes/f06/scene.js` `caseStage`, `lead`). en sync
seat 06.2 at 277.23 s, lag 1.50 s: `lead = arrive(t, Math.max(L(result, researcher), result - 1.4))`; in English
`researcher` (276.72 s) precedes `result` (278.64 s), so the card stands 1.4 s before "The result". In Chinese
`result` (288.40 s) precedes `researcher` (291.04 s) and the card arrives after the name.

**The stop rule's board has no rails** (declaration: `scenes/f06/scene.js` `ruleStage`). The declared board is the
four names and one divider (`r-divider`, w 880); the rails `v2.0.0` drew around the four things
(`rails(520, 1400, 290 + BOARD_DY, 518 + BOARD_DY, lead, [960])`) are not declared. With the rows below still dark,
the lit board stands above the axis and thin. zh: thin during speech 276.23–277.10 s; off-centre `06.1 two
0%/-15%`; off-centre runs 276.23–280.93 s (15.2%); off-centre vertical 276.23–278.87 s (−163.1 px) and
278.87–280.90 s (−144.1 px); thin runs 276.23–280.93 s (5.9%). en: thin during speech 265.80–266.57 s;
off-centre `06.1 two 0%/-15%`; off-centre runs 265.80–269.67 s (15.2%); off-centre vertical 265.80–268.13 s
(−163.1 px); thin runs 265.80–269.67 s (5.9%).

**The stop rule's up link ends in its word** (declaration: `scenes/f06/scene.js` `r-to-up`). The link ends at
`r-escalate`'s box top and the arrow's fill overlaps the word's ink. zh: graphic collision `上报|fill` at 287.1 s
(text [1216, 682, 1265, 708], graphic [1238, 680, 1244, 686]); touching marks `上报`, clear −1 px, 287.17–288.60 s.
en: `Escalate|fill` at 275.43 s; touching marks `Escalate`, clear −0.5 px, 275.50–276.93 s. At `v2.0.0` the link
ended 30 px above the word (`outY - 30`).

**The case's held link crosses the held name** (declaration: `scenes/f06/scene.js` `s-held-way`). The straight link
from the card's bottom to the document's top passes through the held row between them. zh `暂不把它写进|stroke` at
292.93 s (text [921, 604, 1069, 630], graphic [1028, 562, 927, 616]); en `Held back|stroke` at 280.53 s. At
`v2.0.0` the link ran at a typed x left of the name.

**The high-risk what column under the divider's axis** (declaration: `declared/ch07-risk.js` `levelsStage`). zh
ragged columns 07, 347.73–356.43 s: the three lines of the high-risk what (`生产、资金、敏感数据、`,
`安全或合规、删除或覆盖、`, `不可逆的操作，或者对外承诺`) are left-aligned and stand under the centred divider
`lv-rule-1` with their centres −30.2, −17.8 and −5.5 px off its axis (960). At `v2.0.0` the rule was a raw stroke,
not a traced mark, and the what column stood at a typed x (600).

**A scene 07 stroke loses ink** (declaration: `declared/ch07-case.js` `caseTierStage`; cause not yet established).
zh detail ink drop 07 at 386.68 s: a stroke loses 759 of 2,257 px in one frame (`film.js:531`,
`filmkit:drawing/strokes.js`), between `is-standard` (386.27 s) and `report-only` (387.60 s). en at 368.20 s: 754
of 2,282 px.

**Mass off centre** (declaration: the declared trees' balance). zh: 06 298.50–300.75 s (−120.2 px); 07
391.50–397.50 s (96.5 px); 07 401.25–406.75 s (−105.3 px). en: 06 285.75–287.25 s (−99.0 px); 07 365.25–368.00 s
(−237.7 px); 07 383.75–385.75 s (−92.1 px).

**Frames against the release (`v2.0.0`)** (record: `build/evidence/declare-the-boundaries-chapter/frames-vs-release/`).
The declared chapter was drawn once per placer and edition at the instants where the lane's chapter span and the
release's overlap: zh frames 13471–24541 (224.517–409.017 s, 11,071 frames; lane `[223.944, 409.025)`, release
`[224.512, 409.62)`); en frames 12871–23351 (214.517–389.183 s, 10,481 frames; lane `[214.514, 389.193)`, release
`[214.207, 389.336)`). The draw was the engine's native canvas at 60 fps, keyframe group 120, band rows 1890–1990
(zh) and 1896–1968 (en), with the engine's encoder settings; each draw was compared frame by frame with the release
frame at the same instant (ffmpeg `psnr`, luma). The lane's narration is the December state, so the two chapters
start 0.57 s apart in zh and 0.31 s apart in en; at the lowest frames both pictures hold a still frame, so their
value is the layout alone.

Lowest luma PSNR: zh 19.15 dB at frames 21360–21384 (356.000–356.400 s, 25 held frames, scene 07 levels); en
18.79 dB at frames 20281–20348 (338.017–339.133 s, 68 held frames, scene 07 levels). `yoga` and `kiwi` give the same
lowest value and the same frames; the luma PSNR between their two draws is at least 65.66 dB (zh) and 67.11 dB (en),
and against the release the two differ on 156 zh frames and 15 en frames by at most 0.01 dB. Per scene: zh 05
21.08 dB at 264.100 s, 06 22.55 dB at 287.600 s; en 05 19.73 dB at 252.550 s, 06 21.62 dB at 264.517 s. Across the
compared instants the median is 24.34 dB (zh) and 23.97 dB (en) and no frame reaches 40 dB: the declared layout
stacks blocks by content height and centres them on the axis, so the blocks sit lower and inward of the release's
typed positions. The lowest frames, beside the release frame and under both placers, are in the session folder
`build/evidence/declare-the-boundaries-chapter/frames-vs-release/`: `zh-356_000-beside.png`,
`en-338_017-beside.png` and the per-scene lowest `zh-264_100-beside.png`, `zh-287_600-beside.png`,
`en-252_550-beside.png`, `en-264_517-beside.png`, with each instant's three frames also as separate pictures.

## Risks / Trade-offs

- The declaration makes the kinds file general for the film; the chapter measure counts all of it once.
- A declared stage's picture differs from `v2.0.0` wherever the hand-set layout typed a position; the owner judges
  whether the declared chapter reads as well.
- The provisional path pin leaves one film test red by design until the engine release is pinned.

## Migration

The hand-written chapter stays in Git history; no other scene, script or gate changes. After the trial the chosen
placer stays in the engine and the declared form stays as an addition; films may declare scenes one at a time.
