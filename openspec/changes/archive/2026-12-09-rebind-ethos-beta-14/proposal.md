## Why

The repository declares and runs ETHOS 0.2.0-beta.12: `.config/mise/config.toml` pins it in
`[tools."http:ethos"]`, and the family's runtime selection names the 0.2.0b12 runtime (read
2026-12-09). The department head asked that every governed repository still behind 0.2.0-beta.14
rebind now. 0.2.0-beta.14, tagged `v0.2.0-beta.14`, was published on 2026-12-07 at 06:06 UTC and
upgrades from 0.2.0-beta.13 and 0.2.0-beta.12 under `[release.upgrade_from]`. It publishes its own
Mise declaration, `ethos-0.2.0-beta.14.mise.toml`, whose bytes and three platform checksums equal
the asset's published digest and the release's `SHA256SUMS` (read 2026-12-09).

What 0.2.0-beta.14 changes that bears on this repository; the release's own entry is the full list:

- **BREAKING** in the release: ETHOS itself no longer runs on Python 3.12 or 3.13. Its archive
  carries the Python 3.14 runtime that its console launches, and this repository holds no Python
  for ETHOS. The films keep Python 3.12.16, the line `pyproject.toml` declares.
- **BREAKING** in the release: `ethos land --release` derives its tag from `VERSION`. This
  repository's release steps sign a `v*` tag and publish it with `ethos publish`, and never call
  `ethos land --release` (`CONTRIBUTING.md`, Release).
- The paradigm reports two new obligations in a repository's own files — one changelog preamble
  sentence and one opening paragraph of `AGENTS.md` — and one on a release rehearsal. None is
  armed: each names its gaps and blocks nothing. This Change reads what they report and changes no
  document for them.
- The embedded OpenSpec CLI and the shipped gate, format and Ruff policies move. `system/gates.toml`
  and every declared command stay as they are, so the proof sets are unchanged.

## What Changes

- Replace the 0.2.0-beta.12 declaration in `.config/mise/config.toml` with the three rows of the
  declaration published with 0.2.0-beta.14 — `linux-arm64`, `linux-x64` and `macos-arm64` — keeping
  the `http:ethos` table form, and lock it again with native `mise lock`; the lock stays at
  version 3.
- Install the locked supply with byte-code writing off, and bind the repository family to the
  0.2.0-beta.14 runtime through the locked console's `hook install`, keeping the 0.2.0-beta.12
  runtime as the rollback.
- Check both generated pipelines against the 0.2.0-beta.14 common model with
  `ethos lane project --check`, applying the previewed projection only for the drift it reports.
- Change the `Unreleased` Changelog entry that names the ETHOS release the repository runs, which
  this move makes untrue, so that it names 0.2.0-beta.14.

Out of scope: the films' content, picture and sound; an edition, a tag or a release; the changelog
preamble, the `AGENTS.md` opening and the release rehearsal that the new obligations report, which a
later Change takes up from this Change's reading; the engine (filmkit) and every other supply pin;
and Windows, which this pin does not carry.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `openspec/specs` was searched for Mise, the ETHOS release, version pins, upgrades and the tool
supply. `film-reproduction` states the reproduction standard for a rebuild and names no release, and
no other requirement touches the supply, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml` and `.config/mise/mise.lock`; `CHANGELOG.md` under `Unreleased`; the
generated pipelines only where the projection check reports drift; and the repository family's
runtime selection. The films of 1.3.1 stay as released, and the Change cuts no tag. It lands on
`dev`, `main` follows as its mirror. `tasks.md` is the sole progress ledger.
