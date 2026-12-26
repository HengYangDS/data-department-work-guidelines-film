# Proposal

## Why

The rebind Change `rebind-ethos-0-3-0-beta-1` moved Vale to 3.33.1, `@puppeteer/browsers` to
3.3.3, `puppeteer-core` to 26.3.0 and ten Python runtime packages above the versions filmkit
0.53.0 was released on. `filmkit build check` refuses those versions: `register`, `npm_packages`
and `python_lock` compare the film against the engine's record, and the film is built with the
engine 0.53.0 that `pyproject.toml` and `uv.lock` pin (filmkit's newest tag is v0.53.0). The
`documents` question also names `NOTICE` at Prettier 3.10.2 while `package.json` holds 3.10.3.

## What Changes

- Hold the Python runtime packages that `uv.lock` moved above filmkit 0.53.0's record with
  `[tool.uv] constraint-dependencies` in `pyproject.toml`, and lock again: hf-xet 1.8.0, kernels
  0.19.1, markdown-it-py 4.3.0, mlx 0.32.5, mlx-metal 0.32.5, pygments 2.21.0, pyyaml 6.0.4,
  tqdm 4.70.1, typer 0.29.3, urllib3 2.8.0.
- Hold `puppeteer-core` 26.0.0 and `@puppeteer/browsers` 3.3.1 in `package.json` and
  `package-lock.json` at the engine's record.
- Hold `"github:vale-cli/vale"` at 3.31.0 in `.config/mise/config.toml` and lock again.
- Set `NOTICE` Prettier to 3.10.3, the version `package.json` holds.
- Record the hold under `Unreleased` in `CHANGELOG.md`.

Out of scope: moving filmkit to a newer release (none exists), and the other toolchain moves of
the rebind Change (ETHOS 0.3.0-beta.1, node 26.15.1, uv 0.14.0, prettier 3.10.3), which stay.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None (`skip_specs`).

## Impact

`pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `.config/mise/config.toml`,
`.config/mise/mise.lock`, `NOTICE`, `CHANGELOG.md`.
