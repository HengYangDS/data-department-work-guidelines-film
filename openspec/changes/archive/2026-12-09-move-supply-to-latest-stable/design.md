## Context

This repository declares its own supply posture: `.config/mise/config.toml` holds
`minimum_release_age = "24h"` and five lockfile platforms, `pyproject.toml` holds
`exclude-newer = "24 hours"`, and `.config/npm/npmrc` holds `min-release-age=1`. The fleet's audit
applies the same 24-hour cutoff, so every move below had been published for at least a day on
2026-12-09 14:25, when it was measured on `dev` b605eca with
`fleet-supply-audit.py --age-hours=24` (189 rows: 112 ok, 74 move, 2 info, 1 ahead).

## Goals / Non-Goals

Goal: every development and CI pin at its latest stable release that the 24-hour rule admits, with
the lockfiles resolved from the repository's own configuration. Non-goal: the engine, the films and
the December edition, which its own lane owns.

## Decisions

### What moves, and why each is safe

| Supply                | From       | To            | Basis                                                                                                                                                 |
| --------------------- | ---------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mise Node             | 26.13.1    | 26.14.0       | minor, same line                                                                                                                                      |
| Mise uv               | 0.13.10    | 0.13.13       | patch                                                                                                                                                 |
| CI Mise               | 2026.11.14 | 2026.12.5     | patch line; `verification.toml` states the version the job installs                                                                                   |
| `jdx/mise-action`     | v5.5.0     | v5.6.0        | action pin by commit, updated with its release                                                                                                        |
| `prettier`            | 3.10.1     | 3.10.2        | patch                                                                                                                                                 |
| `@puppeteer/browsers` | 3.3.0      | 3.3.1         | patch                                                                                                                                                 |
| `hyperframes`         | 0.9.46     | 0.10.22       | zero-major line, not imported by `picture/` or `tests/`; checked by the suite                                                                         |
| `puppeteer-core`      | 25.19.0    | 26.0.0        | major, not imported by `picture/` or `tests/`; checked by the suite                                                                                   |
| uv `coverage`         | 7.17.5     | 7.18.0        | an exact pin: the pin itself moves, since `uv lock --upgrade` never moves a `==` pin                                                                  |
| uv lock               | 14 entries | latest stable | patch and minor lines (`pydantic`, `numpy`, `regex`, `transformers`, `httpx2`, `httpcore2`, `huggingface-hub`, `idna`, `filelock`, `snowballstemmer`) |

### What is held, and who may move it

- `python` 3.12.16: `pyproject.toml` declares `>=3.12,<3.15`, and 3.15.2 lies outside it. The
  declared range is the repository's own, and this change does not widen it.
- `mlx-audio` 0.5.8, `mlx` 0.32.3 and `mlx-metal` 0.32.3: `pyproject.toml`'s own comment holds the
  speech engine that narrated the accepted editions so every unchanged thought reproduces its
  recording; it says "The next full production moves them". A supply move is not that production.
- `undici` 7.30.2: pinned through `overrides`, which forces one version on every dependent; 8 is a
  new major. An override's major crosses every consumer at once and is decided with them.
- The filmkit pin (`v0.44.1`) and any engine change: filmkit's own Change and release own them, and
  the December edition's lane holds the version.

## Risks / Trade-offs

- The two zero-major or major npm moves change tooling the films do not import; if a tool violates
  that assumption, the suite's picture tests are where it would show, and they run in the proof.
- `transformers` 5.24.1 to 5.27.0 arrives through filmkit's dependency graph; the reproduction
  standard is met only if the accepted editions still rebuild, which the film gates decide and
  which this change does not claim.
