## Why

ETHOS 0.2.0 is released (tag `v0.2.0`, commit `4521849e0`) and is the stable release after `0.2.0-beta.18`. This repository pins `"github:HengYangDS/ethos"` `0.2.0-beta.18`. The session that manages the ETHOS repositories asked on 2026-12-23 to move every managed repository to 0.2.0 (the owner approved at 15:24); its own Change `rebind-ethos-0-2-0` is archived.

## What Changes

- `.config/mise/config.toml`: `"github:HengYangDS/ethos"` moves from `0.2.0-beta.18` to `0.2.0`.
- `.config/mise/mise.lock`: `mise lock "github:HengYangDS/ethos"` writes the 0.2.0 entry for the five targets, with URLs, checksums and `provenance = "github-attestations"`, and prunes the beta.18 entry.
- `CHANGELOG.md`: the Unreleased Changed entry names the 0.2.0 pin.
- Not changed: product code, the film's sources, tests, gates, `.ethos/profile.toml` and the third-party supply.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the Change declares `skip_specs`.

## Impact

- `.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`.
- Every `mise install --locked` resolves ETHOS 0.2.0 through the GitHub release and checks it against the release's attestation.
- Not in scope: the film's picture sources, the redraw Change and the redraw lane.
