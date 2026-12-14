## Why

The owner widened the supply rule on 2026-12-14 11:58 (D-183): every third-party pin moves to its latest
stable release at the 24-hour age, in each repository's own lane. Read on 2026-12-14: Node 26.15.0
(2026-12-07), uv 0.13.15 (2026-12-12T10:36Z) and Mise 2026.12.7 (2026-12-12T11:45Z) are past the hold;
`jdx/mise-action` v5.6.1 was published three hours ago and waits until 2026-12-15T01:29Z.

## What Changes

- Node 26.14.0 to 26.15.0 and uv 0.13.13 to 0.13.15 in `.config/mise/config.toml`, re-locked with `mise lock`.
- `mise_version` 2026.12.5 to 2026.12.7 in `.config/ci/verification.toml`, and the workflow regenerated
  through ETHOS's native projection rather than by hand.
- Held, with the reason in the design:
  - `jdx/mise-action` v5.6.0: `.github/workflows/ci.yml` is ETHOS's projection, and its commit pin moves only
    through an ETHOS release; the archived Change of 2026-12-09 records that a hand edit drifted the projection.
  - `@puppeteer/browsers` 3.3.2 and `puppeteer-core` 26.1.0: filmkit 0.45.0's `released.json` pins 3.3.1 and
    26.0.0, so the move lands with the next filmkit release and this film adopts it then.
  - `python` stays on the line `pyproject.toml` declares.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the film contract, the reproduction standard and every spec-level requirement stay as they are. This
change moves supply only.

## Impact

- `.config/mise/config.toml` and `.config/mise/mise.lock` (Node and uv).
- `.config/ci/verification.toml`, and the projection it feeds.
- `CHANGELOG.md` under `Unreleased`.
