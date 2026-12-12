## Why

filmkit 0.46.0 makes a delivered film's creation time its edition's declared release date, so
packaging one edition twice writes identical films; its release states that a film packaged by it
differs from an earlier one in those two tags alone. A film must now declare `release.date` before
it is packaged again, and this film still pins `v0.45.0` with no date in either script.

The owner's words of 2026-12-12 07:1x: 「让影片补 release.date，再换绑」. The declaration and the
rebind turn out to be one act on a released film: the scripts are film-bound sources of edition
2.0.0's record, and its review binds their bytes, so the declaration can stand only in an edition
this repository builds and reviews. The Change therefore carries edition 2.0.1, and the owner
chooses whether that edition ships now or the declaration waits for the film's next edition.

## What Changes

- `pyproject.toml` and `uv.lock` pin filmkit `v0.46.0`. The release's record of what it was
  released on is `v0.45.0`'s unchanged, so no other package version moves.
- Each edition's script declares `release.date` `2026-12-12`, the day edition 2.0.1 is planned to
  be released. The engine writes that date at `00:00:00Z` into the films' `creation_time` and
  QuickTime CreationDate.
- **BREAKING:** the container tags change once. A film packaged by 0.46.0 carries the declared
  date in `creation_time` and QuickTime CreationDate, where 0.45.0 wrote the run's clock.
- Edition 2.0.1 is built, reviewed, delivered and released with its own record; edition 2.0.0's
  tag, pages and assets stay as released.
- The film's requirements state the declaration: each script declares its edition's release date,
  and the reproduction comparison names the packaging labels it excludes.
- The repository's tasks run the Python 3.14 that `requires-python` declares; today they ask for
  3.12, and `mise run check` stops at `uv sync`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `film-engine`: each script declares its edition's release date, and the delivered film carries
  it.
- `film-reproduction`: the comparison holds each film's tags to the published film's apart from
  the packaging labels, the encoder and the creation date.

## Impact

- `pyproject.toml`, `uv.lock`; `content/zh/film-script.json`, `content/en/film-script.json`;
  `VERSION`; `CHANGELOG.md`; `.config/mise/config.toml` and `.config/mise/mise.lock`;
  `README.md`, `CONTRIBUTING.md`; the two requirement deltas under
  `openspec/changes/adopt-filmkit-0-46-0/specs/`.
- `content/release.json` is written by `filmkit release` for 2.0.1, not edited by hand.
- Out of scope: any change to the films' words, narration, picture, covers or published text, and
  any change to edition 2.0.0's release. Every other film that pins filmkit is outside this
  repository's Change.
