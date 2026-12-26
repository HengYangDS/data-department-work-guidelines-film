# Proposal

## Why

ETHOS 0.3.0-beta.1 was published on 2026-12-26 at 00:12:51 UTC as a pre-release, tagged
`v0.3.0-beta.1` (annotated tag `c2788643`, peeling to `c007b0881`), with the release declaration
`ethos-0.3.0-beta.1.mise.toml`. The owner's rule R-68 asks every governed repository to move its
pin to each new ETHOS release at once. The same release carries the shared rule of Change
`measures-serve-their-outcome` (the design rule on derived measures and protected outcomes).
This repository pins ETHOS 0.2.0, node 26.15.0, uv 0.13.15 and Vale 3.31.0; C-48 moves each to
the latest stable release.

## What Changes

- Move `"github:HengYangDS/ethos"` in `.config/mise/config.toml` from 0.2.0 to 0.3.0-beta.1; move
  node from 26.15.0 to 26.15.1, uv from 0.13.15 to 0.14.0 and
  `"github:vale-cli/vale"` from 3.31.0 to 3.33.1; regenerate `.config/mise/mise.lock` with native
  `mise lock` for the declared platforms.
- Move the locked packages that are behind: `uv.lock` (pygments, pyyaml, tqdm, typer, urllib3 and
  the other outdated items) with `uv lock --upgrade`; `package-lock.json` with
  `puppeteer-core` 25.16.0 to 26.3.0 (a major move), `@puppeteer/browsers` 3.2.6 to 3.3.3 and
  `prettier` 3.9.10 to 3.10.3.
- Carry the new shared design rule on derived measures and protected outcomes in
  `openspec/config.yaml`; it arrived on dev with `deliver-the-declared-edition` (cc03fc0), which
  applied `ethos lane repair-paradigm --apply`, and this Change inherits it on its refreshed base.
- Rebind the repository runtime to 0.3.0-beta.1 through `ethos hook install`.
- Record the move under `Unreleased` in `CHANGELOG.md`.

**BREAKING**: none to the film's inputs or outputs. `puppeteer-core` 26 may change the browser
driver's behaviour; `mise run check` and the full proof accept the move.

Out of scope: the Python line; the workflow pins supplied by the ETHOS model (`checkout`,
`mise-action`), which regenerate after ETHOS's model moves; the publication to the forge and the
Lane's retirement, which follow landing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None (`skip_specs`). The Change moves pins and locked packages, it changes no behaviour the
specs state.

## Impact

The toolchain pin, its lock, two package locks and the changelog move.
