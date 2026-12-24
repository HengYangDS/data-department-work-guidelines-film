## Why

Decision 6 of filmkit's `faster-films-less-by-hand` design (owner: 「照这个设计做」, 2026-12-24 16:56 CST) sets a
trial: the DDWG film's chapter `boundaries` (segments 05, 06 and 07) is declared once and placed twice, by Yoga and
by the constraint solver, on the engine's declared form (`declare-scenes-and-place-them`). The trial is judged by the
lines a thought needs, by the film's picture gates passing unaided, and by the frames against the released picture
`v2.0.0`; the owner chooses the placer after seeing the frames. Nothing is released until then.

## What Changes

- `picture/film/scenes/f05/scene.js`, `f06/scene.js` and `f07/scene.js` declare the chapter: each states its marks,
  their words and their relations and types no x or y position. Widths and gaps the hand-written scenes kept as
  numbers (rail extents, column and cell widths, wrapping widths, gaps) stay in the declaration as relations or
  spacing. The hand-written f07 stage modules (`weights.js`, `levels.js`, `review.js`, `case-level.js`, `six.js`)
  leave; scene 07's seven stages become a declaration in `picture/film/declared/ch07-risk.js` and `ch07-case.js`,
  with shared builders in `declared/build.js`.
- `picture/film/declared/kinds.js` registers the film's mark kinds through the engine's `defineKind` (names and
  notes, built phrases and rules, person, agent, stop, gears, ring, document, record, seal, balance, card, tag,
  chip, force bar, check, cross, case point, level tile, plate, refused plate and refused name, boxed word, lined
  phrase, rails, divider, track, and the film's link).
- `picture/film/declared/placer.js` names the placer under trial: `window.__placer` when the frame comparison sets
  it, else `yoga`.
- `package.json` and `package-lock.json` take `yoga-layout` 3.2.1 and `@lume/kiwi` 0.4.4 as dev dependencies: the
  engine's declared form resolves them from the film.
- `pyproject.toml` and `uv.lock` (provisional, trial only): filmkit resolves to the engine Change's lane by path
  until the engine release that carries the declared form; the final commit pins that release's tag.
- Not changed: the scripts, voices, narration, captions, the other scenes, `system/gates.toml`, `content/film.toml`,
  the review floors and every gate.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the Change declares `skip_specs`.

## Impact

- The picture of scenes 05, 06 and 07 only; the other scenes and every audio byte stay as they are.
- Under the provisional path pin, `tests/test_film.py::test_the_engine_is_the_release_the_lock_pins` fails by design
  (it asks a released tag); the picture gates, name rules and review floors are the trial's gates. The pin test
  passes again once the engine release is pinned.
- Film Change open until the owner has seen the frames and chosen the placer; the unchosen placer and its package
  then leave the engine and this film.
