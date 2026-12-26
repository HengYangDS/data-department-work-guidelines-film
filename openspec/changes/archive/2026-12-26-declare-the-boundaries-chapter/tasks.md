# Tasks: declare the boundaries chapter (trial)

## 1. The declaration

- [x] 1.1 Register the film's mark kinds in `picture/film/declared/kinds.js` through the engine's `defineKind`, each
      measured by the film's own text wrappers and drawn by its own helpers. Done when each kind measures and draws
      in the composed script for both editions and both placers.
- [x] 1.2 Declare scene 05 (`scenes/f05/scene.js`): the four boundaries between rails, the colleagues' reliance and
      the two crossings. Done when both stages draw in zh and en under `yoga` and `kiwi`.
- [x] 1.3 Declare scene 06 (`scenes/f06/scene.js`): the stop rule, the case's stop and the affected step. Done when
      its three stages draw in zh and en under `yoga` and `kiwi`.
- [x] 1.4 Declare scene 07 (`scenes/f07/scene.js` on `declared/ch07-risk.js` and `ch07-case.js`): the seven stages; remove the hand-written
      f07 stage modules. Done when its seven stages draw in zh and en under `yoga` and `kiwi`.
- [x] 1.5 Take `yoga-layout` 3.2.1 and `@lume/kiwi` 0.4.4 in `package.json` and `package-lock.json`; point
      `pyproject.toml` and `uv.lock` at the engine Change's lane by path for the trial. Done when the film's picture
      tests (`npm test`) pass.

## 2. The film's gates, unaided

- [x] 2.1 Run the film's picture gates on the declared chapter (both editions, both placers) with no exclusion,
      override or edit to a gate: frame, sync, texts, motion, detail and mass audits, wrapping rules, name rules and
      review floors. Done when each edition's check passes with the gates as they stand, or every finding is recorded
      in `design.md` against the declaration or the placer.

## 3. Frames against the release

- [x] 3.1 Draw the declared chapter at the same instants as `v2.0.0`, once per placer and edition, and compare each
      against the release picture: the lowest luma PSNR and the frames where it is lowest. Done when both placers'
      figures are recorded and the lowest frames are put beside the release picture for the owner.

## 4. Measures

- [x] 4.1 Count the lines a thought needs: non-blank lines of the chapter's declaration and the film's added kinds
      over the 20 thoughts, against 1,392 (70 a thought) at `v2.0.0`. Done when the count is recorded beside the
      baseline.

## 5. After the owner's choice

- [x] 5.1 Pin the engine release that carries the declared form in `pyproject.toml` and `uv.lock`; drop the
      unchosen placer's package from `package.json`. Done when `tests/test_film.py::test_the_engine_is_the_release_the_lock_pins`
      passes and the full film check passes. Commit `1f50ac4` pins v0.53.0 (`df2e7f6d`) and drops `yoga-layout`;
      the pin test passes and `mise run check` passes (ticket 33906).
- [x] 5.2 Record the owner's judgement and the chosen placer in `design.md`, commit the final picture and archive
      the Change only after the owner has chosen. D-269 chose `kiwi`; the frames, the gates' pass and the 0.53.0 pin
      are recorded in `design.md`.
