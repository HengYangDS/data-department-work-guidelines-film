## Why

`pyproject.toml` pins `filmkit` `v0.45.0`, the engine of 2.0.0, while the engine is at `v0.49.1`.
Three releases in between break the film's sources, and a patch release after them lets the rebuild
pass its own stage check:

- **0.46.0** (`make-packaging-digest-stable`): each script's `release` declares `release.date`, the
  date the delivered film carries as its creation date; packaging refuses a script without one.
- **0.48.0** ships the layout release `hold-the-film-skeleton-once`: the skeleton is declared once,
  in `[[chapters]]` of `content/film.toml`; each script holds only its words, keyed by the
  skeleton's ids; each edition's floor and speaking-rate line stand in its editions table; the
  uncaptioned picture is drawn from its own stage.
- **0.49.0** ships `compose-the-picture`: the engine composes the picture from the film's
  `picture/film/` modules and its own library, imported as `filmkit/<path>`; the film's values
  reach the library through `picture/film/palette.js`; `picture/film.js`, `picture/bundle.mjs` and
  the `compose` script leave.
- **0.49.1** carries `resolve-the-staged-member-source`: a built edition's `filmkit build
check-picture` reads the composed script where the place rule resolves it. v0.49.0, tagged
  `07107585`, refused every built edition with "Staged member differs from its record or source:
  film.js", so the rebuild of task 6.1 cannot pass its verification on v0.49.0.

`filmkit check --read-only` at 0.49.0 refuses the sources with 199 findings: the declaration's
withdrawn keys, the scripts in their list form, the pin `v0.45.0`, and the four versions `NOTICE`
states for packages the lock and manifest hold.

## What Changes

- `pyproject.toml` pins `filmkit` `v0.49.1`; `uv lock` and `npm install --package-lock-only`
  follow; `NOTICE` states the adopted versions.
- Both scripts' `release` objects declare `date`.
- `content/film.toml` declares `[[chapters]]` with `[[chapters.segments]]`, each segment carrying
  its `source_sections` and `concepts` once for both editions; both scripts key their `chapters`
  and `segments` by id and drop `source`, `timing_state`, and each segment's `chapter`,
  `source_sections` and `concepts`.
- `[review] clarity_minimum_db` moves to `[editions.zh]` and `[editions.en]`;
  `[narration.flow] speaking_rate_limit` moves to `[editions.en]`; `[picture] capture` leaves.
- The functions the engine library holds leave `picture/film/`; the film's modules import them as
  `filmkit/<path>` and pass the film's law from `picture/film/palette.js` where the library asks
  for it. `picture/film.js`, `picture/bundle.mjs` and the `compose` script leave.
- `[release] sources`, the format and eslint policies, `CONTRIBUTING.md` and the picture tests
  follow the modules.
- Both editions are rebuilt and compared with the published 2.0.0 as a report.

## Capabilities

### New Capabilities

None: this Change adopts an engine release and declares no new capability.

### Modified Capabilities

None: the film's narration, picture, delivery and gates keep their specification, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

- `pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `NOTICE`, `CONTRIBUTING.md`,
  `CHANGELOG.md`.
- `content/film.toml`, `content/zh/film-script.json`, `content/en/film-script.json`.
- `picture/film/**` (the modules, the deleted engine-held functions and the removed `film.js`),
  `picture/bundle.mjs` (removed).
- `.config/checks/format-selection/policy.toml`, `.config/checks/eslint/policy.toml`,
  `tests/picture/**`.
- `.config/mise/config.toml`, `.config/mise/mise.lock` (Vale 3.31.0), `.gitattributes`.
- Both editions' rebuild and the comparison report; no film is released by this Change.

Out of scope: the lane `work/20261220-redraw-the-picture-to-the-two-rules`, any change to the
narration's text, and cutting the next release.
