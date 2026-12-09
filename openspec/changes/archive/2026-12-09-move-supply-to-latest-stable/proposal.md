## Why

The development supply is behind its latest stable releases, and this repository holds third-party
supply for 24 hours before taking it (`.config/mise/config.toml`, `exclude-newer` in `pyproject.toml`,
`.config/npm/npmrc`). Measured on `dev` b605eca with a 24-hour cutoff on 2026-12-09: 74 rows move
across Mise, `uv.lock`, `package-lock.json`, the CI's Mise and its action.

## What Changes

- Mise tools move to their latest stable releases: Node 26.13.1 to 26.14.0 and uv 0.13.10 to
  0.13.13; `python` stays at 3.12.16, since `pyproject.toml` declares `>=3.12,<3.15`.
- The hosted GitHub job moves to Mise 2026.12.5 and `jdx/mise-action` v5.6.0, and the GitLab job's
  declared Mise version follows the same release.
- npm moves four top-level pins — `prettier` 3.10.2, `@puppeteer/browsers` 3.3.1, `hyperframes`
  0.10.22 and `puppeteer-core` 26.0.0 — and 50 transitive entries of `package-lock.json`.
- uv moves its `coverage` pin from 7.17.5 to 7.18.0 and 14 lock entries (`pydantic`, `pydantic-core`,
  `numpy`, `regex`, `transformers`, `httpx2`, `httpcore2`, `huggingface-hub`, `idna`, `filelock`,
  `snowballstemmer`
  and the MLX runtime that the speech engine's override leaves alone).
- Held, with the reason written in the design: `python` (declared range), `mlx-audio`, `mlx` and
  `mlx-metal` (the reproduction override that keeps the accepted editions' narration), `undici` 8
  (a new major behind an override) and the filmkit pin (the December edition's version).

**BREAKING:** `puppeteer-core` 25 to 26 and `hyperframes` 0.9 to 0.10 cross a major and a zero-major
line. Neither is imported by this repository's sources; the design states what was checked.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the film contract, the reproduction standard and every spec-level requirement stay as they
are. This change moves supply only.

## Impact

- `.config/mise/config.toml` and `.config/mise/mise.lock` (Node and uv).
- `.config/ci/verification.toml` and `.github/workflows/ci.yml` (Mise 2026.12.5 and the action).
- `package.json` and `package-lock.json`; `pyproject.toml` (the `coverage` pin) and `uv.lock`.
- `CHANGELOG.md` under `Unreleased`.

Out of scope: the filmkit pin and any engine change, which go through filmkit's own Change and
release; the December edition's lane; and this repository's ETHOS runtime binding.
