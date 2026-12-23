## Why

ETHOS v0.2.0-beta.18 is released (tag `a1512bc5`, peel `75c0a7def`) and is the first runtime that accepts a `[screen]` declaration in `.ethos/profile.toml`. This repository pins `"github:HengYangDS/ethos"` `0.2.0-beta.15`. The session that manages the ETHOS repositories asked on 2026-12-22 (its R-65; owner directive R-67 of 01:37:48) to move the pin and check the `[screen]` declaration; its scan at ETHOS dev `31e7b19eb` on this repository's dev reports no gap.

## What Changes

- `.config/mise/config.toml`: `"github:HengYangDS/ethos"` moves from `0.2.0-beta.15` to `0.2.0-beta.18`.
- `.config/mise/mise.lock`: `mise lock "github:HengYangDS/ethos"` writes the beta.18 entry for the declared platforms, with URLs, checksums and `provenance = "github-attestations"`.
- `.ethos/profile.toml`: checked; no `[screen]` declaration is added unless the beta.18 scan reports a gap (see the design).
- `CHANGELOG.md`: one entry under Changed.
- Not changed: product code, the film's sources, tests, gates and the third-party supply.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the Change declares `skip_specs`.

## Impact

- `.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`; `.ethos/profile.toml` is checked and
  stays as it is unless the scan finds a gap.
- Every `mise install --locked` resolves ETHOS 0.2.0-beta.18 through the GitHub release and checks it against the
  release's attestation.
- Not in scope: the film's picture sources, its Changes and the redraw lane.
