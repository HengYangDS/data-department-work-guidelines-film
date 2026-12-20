# Design: adopt filmkit 0.49.1

## Context

`ddwg-film` pins `filmkit` `v0.45.0`, the engine 2.0.0 was built with (commit `91850e5`, tag
`v2.0.0`, 2026-12-11); this lane's base is `8de833a` (2026-12-20), 106 commits later. The engine
is at `v0.49.1`. Between them, three releases break the film's sources: 0.46.0
(`make-packaging-digest-stable`) asks each script's `release` for `date`; 0.48.0 ships the layout
release `hold-the-film-skeleton-once`; 0.49.0 ships `compose-the-picture`. `filmkit check
--read-only` at 0.49.0 reports 199 findings, all in the declaration, the two scripts, the pin and
four versions in `NOTICE` (read 2026-12-20 in this lane).

The engine states the adoption in two places: `hold-the-film-skeleton-once`'s Migration Plan gives
the order of one film's adoption lane (its steps 1 to 8) and the two films' counts; and
`compose-the-picture`'s Migration Plan names the film's picture edits, which stand inside that
lane. Its design decision 6 lists the library's modules and the film values each reads from
`film/palette.js`.

## Goals / Non-Goals

**Goals:** sources that `filmkit check` accepts at 0.49.1 with no finding; the film's picture
drawn by the engine's library from the film's modules with the same frames; both editions rebuilt
from the landed narration takes with no new synthesis and compared with the published 2.0.0 as a
report, each difference named with its Change.

**Non-Goals:** the narration's text or its timing, the picture's composition (the lane
`work/20261220-redraw-the-picture-to-the-two-rules` owns it), any release of the film, and the
`release.date` a later edition will package with.

## Decisions

### Decision 1: one lane takes both breaks, in the engine's Migration Plan order

Rests on: `hold-the-film-skeleton-once` Migration Plan ("each film adopts them in one lane") and
`compose-the-picture` Migration Plan. The order is the engine's: pin and supply; the declaration
(`release.date`, `[[chapters]]`, keyed scripts, the editions' values); the picture modules; the
tests, policies and documents; the narration, which reuses every take; the rebuild; acceptance
(`filmkit verify --technical-only` and the comparison report). The 0.46.0 declaration
(`release.date`) lands in the same commit as the pin it does not precede, because no release is
cut between them.

### Decision 1a: the pin is v0.49.1, not v0.49.0

v0.49.0 was tagged at `07107585`, before `resolve-the-staged-member-source` landed on filmkit's
`dev`; its stage check reads the composed script at `build/runtime/work/composition/film.js`,
which `compose-the-picture` no longer writes, so every built edition is refused by `filmkit build
check-picture`. v0.49.1, tagged at `5a987a5d` on 2026-12-20, carries the fix and changes nothing
else (the release diff is that Change, its source, tests, specs and archive files, the release
Change, `CHANGELOG.md`, `VERSION` and `docs/install.md`).
The pin therefore moves from v0.49.0 to v0.49.1 with `uv lock`; the npm packages are the same in
both releases (`src/filmkit/released.json` is unchanged), so `package.json` and `package-lock.json`
stay as task 1.1 left them.

### Decision 2: each script's `release` declares `"date": "2026-12-20"`

0.46.0 refuses to package a script without `release.date`; the packaged container's creation time
becomes `<date>T00:00:00Z` (`packaging.py`, `declared_release_date`). Both scripts declare
`2026-12-20`, the day this Change is made (the Change's `.openspec.yaml` carries it). A release
lane sets the date of the edition it packages before its review, because each review round binds
the script's hash (`review/round.py`). Packaging is not part of this Change, so the value is
declared and not packaged here.

### Decision 3: the skeleton moves from the Chinese script into `[[chapters]]`; both scripts are keyed by id

The two scripts hold the same 11 chapter ids, the same 29 segment ids in the same order, and each
segment the same `source_sections` (96 in all) and `concepts` (read 2026-12-20). So the skeleton
is stated once: `[[chapters]]` in `content/film.toml` lists each chapter's `id` and its
`[[chapters.segments]]`, each with its `id`, `source_sections` and `concepts`
(`filmkit.film.Chapter`, `Segment`). Each script keeps its own `chapters` (titles, keyed by id)
and `segments` (the words, keyed by id, in the skeleton's order) and drops each segment's
`chapter`, `source_sections` and `concepts`; `filmkit edit --successors` removes `source` and
`timing_state`. Acceptance: `filmkit check` passes, and each edition's joined script
(`filmkit.script.read`) equals the script before the move but for those keys.

### Decision 4: the editions' values stand in the editions' tables

`[review] clarity_minimum_db = { zh = 18.0, en = 18.0 }` becomes `clarity_minimum_db = 18.0` in
`[editions.zh]` and `[editions.en]`; `[narration.flow] speaking_rate_limit = { en = 6.90 }`
becomes `speaking_rate_limit = 6.90` in `[editions.en]`, and the table, which held no other key,
leaves; `[picture] capture` leaves, since both pictures of an edition are drawn from their own
stages and no `uncaptioned_picture` key is declared.

### Decision 5: the film's picture modules import the engine library and pass the film's law as arguments

`picture/film/playback.js` stays the entry. `picture/film/palette.js` gains the values the library
reads: `FRAME_WIDTH` (1920, the layout's screen width), `FACES` (`latin`, `latinBold`, `cjk`,
`cjkBold`), `CAMERA` (`push`, `reveal`, `drift` — empty for each of this film's 29 segments, whose
pictures are still), `HEAD_INK` and `MEASURING_FONT`. The modules whose functions the library
holds leave the film (`canvas.js` keeps `resolution`; `timeline.js`, `scenes/registry.js`,
`timing/easing.js`, `timing/stages.js`, `framing/measuring.js`, `framing/camera.js` go), and each
film module imports those functions as `filmkit/<path>`. The film keeps the functions whose law
is its own (its pacing, its links' end point, its symbols, its list levels, its name wrapping,
its terms). `illustrative` arrives from the library as `illustrative(alpha, pill)`: the film's
wrapper `picture/film/framing/chapters.js` binds the film's `pill` and keeps the call sites, as
the engine's own migration did (`compose-evidence/tools/migrate.py`, `WRAPPED`). `picture/film.js`,
`picture/bundle.mjs` and the `compose` script leave; `[release] sources` lists the tracked
`picture/film/**/*.js` modules by path; the ESLint and format-selection policies name the same
set.

### Decision 6: the picture tests use the engine's testing entry

`tests/picture/page.mjs` takes `openComposition(code, timeline)` and `openModules(code, timeline,
entry)` from the engine's `picture/testing.mjs` instead of opening `picture/film.js`. Tests that
import film modules directly (`draw.test.mjs`, `pace.test.mjs`) register the same `filmkit/` and
`film/` resolve hooks the engine's `openModules` registers. The bundle-equality test and the test
that every paint of a scene is traced to a line of `picture/film.js` go, since the composed
picture is the engine's output; the engine's tests hold the composition, and the film's tests
hold the film's modules and its frames.

### Decision 7: the narration reuses every take; the rebuild is compared with 2.0.0 as a report

The spoken part of each request is unchanged, so `filmkit narrate --edition all` reuses every
landed take and synthesizes none (`filmkit plan --json` names `narrate` stale under the spoken
part and the order). The rebuild runs under the host's ticket rules. `filmkit verify --release`
compares with the release a source digest names; after a layout change no such release stands, so
the comparison against `/Users/yheng/projects/ddwg-film/build/artifacts/release-2.0.0` is a report
that names each difference and its Change: `make-packaging-digest-stable` (a container's creation
time), `design-scene-01-on-its-own-marks` and `settle-scene-01s-five-findings` (picture changes
already in this lane's base since 2.0.0; the first also the December narration build's takes,
which move both editions' timings, soundtracks and caption times), and this Change, whose library
migration the engine measured with no drawn frame of this film changed. `filmkit verify
--technical-only` proves the rebuilt kinds and files.

## Risks / Trade-offs

- **A moved source section or concept lost.** → The skeleton is generated from the Chinese script
  and compared against both scripts before the scripts are keyed; the joined script is compared
  with the script before the move (Decision 3).
- **A film module imports a library function whose law differs.** → Only the functions design
  decision 6 lists are imported; a name the library does not hold is refused at composition. The
  rendered frame digests of the rebuild are compared with the lane's pre-Change picture in the
  comparison report.
- **The rebuild differs from 2.0.0 in more than packaging.** → Expected: the base already holds
  `design-scene-01-on-its-own-marks` and `settle-scene-01s-five-findings`; every other difference
  is reported and answered before archive.

## Migration Plan

Steps are the tasks' groups: pin and lock; declaration; picture modules; tests, policies and
documents; narration; rebuild and comparison; acceptance. To roll back, a film pins `v0.45.0` and
returns its sources to this lane's base (`8de833a`).

## Open Questions

None.
