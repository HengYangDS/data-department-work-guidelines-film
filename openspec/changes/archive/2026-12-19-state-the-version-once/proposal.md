## Why

`VERSION` owns the film version, and `filmkit`'s `packaging.film_version()` reads it. `README.md`
still hand-writes the current version `v2.0.0` in two places: the paragraph on the current editions
(line 13) and the download command under "Comparing a rebuild with the published films" (line 54).
The same paragraph also states the December edition's review figures from round 2 (Chinese 96.9,
English 98.5, English narration performance 94), while the published release record
`content/release.json` hashes the round-6 review records: Chinese 96.3, English 98.7, every Chinese
dimension at 95 or above, no material finding in either edition, English narration performance 96.

`CHANGELOG.md` has a `## [2.0.0]` section but no `[2.0.0]:` link reference, and its `[Unreleased]:`
link still compares from `v1.3.1`. `filmkit release` writes the version's link reference and moves
`[Unreleased]` from release `a2897fae` of the engine on, but only when the next version is
released, so the 2.0.0 entries stay missing until then.

## What Changes

- `README.md` line 13: the current editions are named without the version, as "the latest release
  that publishes films", following `ethos-film`'s `README.md:11`; the pages of the earlier releases
  stay named as records.
- `README.md` line 54: the download command names the release of the checked-out source,
  `"v$(cat VERSION)"`, so that `VERSION` stays the only place the current version is written.
- `README.md` line 11: the review paragraph states the published round-6 figures (96.3 and 98.7)
  and drops the stale sentence that English narration performance stands at 94.
- `CHANGELOG.md`: add `[2.0.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v1.3.1...v2.0.0`
  and point `[Unreleased]:` at `https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v2.0.0...HEAD`.
  No released section's text changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The films, their sources, the release record and the build behave as before; only the
README's wording and the Changelog's link references change, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

`README.md` and `CHANGELOG.md` alone. No film source, build, test, gate or CI file changes.

Out of scope: adopting a newer `filmkit` release, moving `VERSION`, changing any released
Changelog section's text, and the lane `work/20261215-settle-scene-01s-five-findings`.
