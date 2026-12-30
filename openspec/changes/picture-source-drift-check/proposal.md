## Why

`content/film.toml [release] sources` and the format policy's `film-media-bound-sources` list name
the picture modules by hand. Twice already they drifted from what the composition actually
imports: the redraw of 2026-12-27 left eleven listed modules no scene reached (removed in
`561f627`), and today `picture/film/wording.js` (added by `e31c172`) is imported by four modules
and named in neither list nor the release record. No check compares the two.

## What Changes

- Add one test that walks the static imports from the composition entry
  `picture/film/playback.js` and requires the set of reached modules to equal the `picture/film/*.js`
  paths the declaration lists (and the format policy to list the same). A listed module nothing
  reaches, or a reached module nothing lists, refuses.
- Put `picture/film/wording.js` in both lists, closing the drift the check finds.

Not in scope: the release record regeneration (the next film release, where the films are rebuilt
and the record written) and any picture change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

`tests/delivery/test_release.py`, `content/film.toml` and
`.config/checks/format-selection/policy.toml` only. No picture code or film changes.
