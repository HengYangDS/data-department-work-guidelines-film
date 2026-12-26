# Design

## Context

`.config/mise/config.toml` pins node 26.15.0, python 3.14.11, uv 0.13.15, `github:HengYangDS/ethos`
0.2.0 and `github:vale-cli/vale` 3.31.0, locked for five platforms. `uv.lock` and
`package-lock.json` hold the Python and npm packages.

## Goals / Non-Goals

**Goals:**

- The ETHOS pin names 0.3.0-beta.1 and the lock holds its archives for the declared platforms with
  provenance.
- node is 26.15.1, uv is 0.14.0 and Vale is 3.33.1.
- Both package locks are at the latest stable releases.
- `openspec/config.yaml` carries the new shared design rule on derived measures.

**Non-Goals:**

- Moving the Python line or the workflow pins the ETHOS model supplies.
- Changing the film's declared content.

## Decisions

### 1. One Change for the pin, the shared rule and the package moves

R-68 moves the pin at once; the package moves and the shared rule join the same repository Change
so this repository sees one landing.

### 2. The shared rule arrives through the base

The new shared design rule on derived measures and protected outcomes is already in
`openspec/config.yaml` on dev from `deliver-the-declared-edition` (cc03fc0), which applied
`ethos lane repair-paradigm --apply`. This Change inherits it on its refreshed base and edits no
rule.

### 3. The runtime rebinds through the product's activation route

`ethos hook install --runtime` selects the 0.3.0-beta.1 runtime and records the rollback digest.

## Risks / Trade-offs

- `puppeteer-core` moves a major version (25 to 26); the browser-driven picture checks and the
  Node tests are the test. If the move adds a gap, the pin, locks and paradigm land first and the
  package moves split into their own Change.
