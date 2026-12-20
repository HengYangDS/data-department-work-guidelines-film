# Tasks: adopt filmkit 0.49.1

## 1. Pin and supply

- [x] 1.1 `filmkit adopt v0.49.0` in this lane; `uv lock`; `npm install --package-lock-only --include=dev`;
      `mise run bootstrap`; update `[tool.uv] constraint-dependencies` where the check names a package. Done when
      `pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json` and `NOTICE` hold the engine and the versions
      the check names, and `filmkit check --read-only` reports no `python_lock` or `documents` finding.
- [x] 1.2 Move the pin from v0.49.0 to v0.49.1, which carries `resolve-the-staged-member-source`
      (Design Decision 1a): set the `pyproject.toml` tag to v0.49.1, run `uv lock`, update the tag in
      `README.md`, the engine version in `NOTICE` and the `CHANGELOG.md` entry. Done when `uv.lock`
      resolves filmkit at v0.49.1 (`5a987a5d`) and `filmkit check --read-only` reports no finding.
      `uv lock` updated filmkit v0.49.0 (07107585) -> v0.49.1 (5a987a5d); installed engine 0.49.1;
      `filmkit check --read-only` exit 0.

## 2. Declaration

- [x] 2.1 Each script's `release` declares `"date": "2026-12-20"`. Done when both scripts load with it and the
      packaging reader (`filmkit.delivery.packaging.declared_release_date`) returns the day.
- [x] 2.2 Declare `[[chapters]]` and `[[chapters.segments]]` in `content/film.toml` from the Chinese script; check
      both scripts against it (11 chapters, 29 segments, 96 source sections, identical concepts); key both scripts'
      `chapters` and `segments` by id and drop the segment keys the skeleton now holds; `filmkit edit --successors`
      removes `source` and `timing_state`. Done when `filmkit check --read-only` names no `[[chapters]]`, list-form
      or segment-key finding, and each edition's joined script (`filmkit.script.read`) equals the script at
      `8de833a` but for those keys.
- [x] 2.3 Move `clarity_minimum_db` into `[editions.zh]` and `[editions.en]`, `speaking_rate_limit` into
      `[editions.en]`; remove `[narration.flow]` and `[picture] capture`. Done when `filmkit check --read-only`
      names no `clarity_minimum_db`, `speaking_rate_limit` or `capture` finding.

## 3. Picture modules

- [x] 3.1 Add `FRAME_WIDTH`, `FACES`, `CAMERA`, `HEAD_INK` and `MEASURING_FONT` to `picture/film/palette.js`;
      delete the film modules whose functions the engine library holds; import those functions as `filmkit/<path>`;
      keep the film's own-law functions; bind `illustrative`'s `pill` in the film's `framing/chapters.js`. Done
      when the film's compositions render in both editions and their drawn-frame digests equal those of the
      composition at `8de833a`.
- [x] 3.2 Delete `picture/film.js` and `picture/bundle.mjs`; remove the `compose` script and update
      `test:coverage`; list the tracked `picture/film/**/*.js` modules in `[release] sources` and in the
      format-selection and ESLint policies. Done when `npm test` runs without the bundle and
      `filmkit check --read-only` reports no `declaration` finding about `[release] sources`.

## 4. Tests, policies and documents

- [x] 4.1 `tests/picture/page.mjs` opens the film through the engine's `picture/testing.mjs` (`openComposition`,
      `openModules`); tests that import film modules directly register the same `filmkit/` and `film/` resolve
      hooks; drop the bundle-equality test and the `film.js` line-trace test; update the composition, draw, pace
      and modules tests. Done when `npm test` passes.
- [x] 4.2 `CONTRIBUTING.md` states the composed picture in place of the bundle; `CHANGELOG.md` records the adoption
      under Unreleased; `README.md` and `NOTICE` are consistent. Done when `npm run format:markdown:check` passes
      and the pytest delivery tests pass.

## 5. Narration

- [x] 5.1 `filmkit narrate --edition all` reuses every landed take of both editions and synthesizes none. Done when
      its receipt names no synthesized take and `filmkit plan --json` reports no narration refusal.
      Under host ticket `97605` at v0.49.1: zh and en converge `takes_generated: 0`, `takes_found: 0`,
      206 thoughts each settled after first take; 58 take states `reused`; `filmkit plan --json`
      shows narrate:zh and narrate:en fresh with no narration refusal (`build/evidence/adopt-filmkit-0-49-0/narrate-r3.out`).

## 6. Rebuild and comparison

- [x] 6.1 `filmkit build all` renders both editions under a host ticket; `filmkit verify --technical-only` passes.
      Done when both editions' build receipts and the verification pass are recorded.
      At v0.49.1 each node ran under its host ticket (check-picture, render-picture, render-picture-uncaptioned,
      qualify-renderer, compare-pictures, package-film, scan-film, verify; validate-picture light); a
      `filmkit plan --json` run after it shows 36 nodes fresh, 0 refusals, 0 missing tools
      (`build/evidence/adopt-filmkit-0-49-0/plan-after-build.json`); `filmkit verify --technical-only` passes,
      1801 files hashed, zh and en verdict pass (`verify-technical-r1.out`).
- [x] 6.2 Compare the rebuild with `/Users/yheng/projects/ddwg-film/build/artifacts/release-2.0.0` as a report in
      `build/evidence/`, each difference named with its Change (`make-packaging-digest-stable`,
      `design-scene-01-on-its-own-marks`, `settle-scene-01s-five-findings`, this Change), and answer each
      difference. Done when the report is written and no difference is unexplained.
      Report: `/Users/yheng/projects/ddwg-film/build/evidence/adopt-filmkit-0-49-0/comparison-report.md`; every
      difference named and answered; `design-scene-01-on-its-own-marks` added to the Change list (history
      between 2.0.0 `91850e5` and base `8de833a`).

## 7. Acceptance

- [x] 7.1 `filmkit check --read-only` at 0.49.1 reports no finding; `npm test`, `pytest` and the format checks
      pass at the lane's head. Done when each command's exit is zero.
      At `c4a698b`: `filmkit check --read-only` exit 0 (`build/evidence/adopt-filmkit-0-49-0/check-readonly-r2.out`);
      under host ticket `01797808149990749000-54888-81aab8a3b1671c0f.json`, `mise run check` exit 0 — dependencies
      check ok, `npm test` 42 tests 35 pass 0 fail 7 skipped, Prettier check pass, `pytest -q tests` 15 passed
      (`check-r2.out`, `check-r2.err`).
- [x] 7.2 One independent review of the whole change, by a reviewer that has not seen it; its findings answered in
      code or in `design.md`. Done when the review's answers are recorded in the evidence.
      A fresh reviewer session (opus, read-only) of `8de833a..e870e79`: verdict block, 6 findings, all confirmed
      and fixed in `c4a698b`. Report and answers:
      `/Users/yheng/projects/ddwg-film/build/evidence/adopt-filmkit-0-49-0/review-r1.md`, `answers-r1.md`.
- [x] 7.3 The full proof (`ethos prove --full`) passes at the lane's head under a host ticket. Done when the
      proof's verdict is pass.
      At `fc689da`, under host ticket `01797810505082692000-18564-588d42bd551a9f82.json` alone: verdict pass, state
      proven, required_gaps [], `native-behavior` pass in 10.05 s (`proof-full-r2.out`, `proof-full-r2.err`). The
      first proof at `2c275f4` gapped at `native-behavior` because `picture/film/naming/terms.js`, unused after
      filmkit 0.49.1, was in the coverage subjects; removed in `fc689da`.
