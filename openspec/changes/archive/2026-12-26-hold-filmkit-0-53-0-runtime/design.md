# Design

## Context

Filmkit 0.53.0 carries its release record in `filmkit/released.json`: the npm packages a film
declares (`@lume/kiwi` 0.4.4, `@napi-rs/canvas` 1.2.1, `@puppeteer/browsers` 3.3.1, esbuild
0.28.2, `puppeteer-core` 26.0.0), the 53 Python runtime packages and the Vale release 3.31.0
that applies the register style. `filmkit check` compares the film's `package.json`,
`package-lock.json`, `uv.lock` and Mise pin against that record.

## Goals / Non-Goals

**Goals:** `filmkit build check` passes on dev with filmkit 0.53.0.

**Non-Goals:** changing the engine, the film's content, or the rebind's other moves.

## Decisions

### 1. Hold to the engine's record, not revert the rebind

The rebind change stays; only the versions filmkit 0.53.0 was released on are held, as the
engine's own `python_lock` finding asks (`[tool.uv] constraint-dependencies` and lock again).

### 2. Prettier stays at 3.10.3 and NOTICE follows

Prettier is not in the engine's npm record; the rebind's move to 3.10.3 stays and `NOTICE` is
corrected to it.

## Risks / Trade-offs

- Any film that pins filmkit 0.53.0 must hold these versions until a filmkit release records
  newer ones; lifting a hold means bumping the engine tag and regenerating `NOTICE`.
