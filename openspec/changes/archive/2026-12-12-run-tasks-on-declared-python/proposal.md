## Why

On 2026-12-11, in `4e80060`, `pyproject.toml` moved to `requires-python = ">=3.14,<3.15"` for
filmkit `v0.45.0`, and `uv.lock` was solved for 3.14. The repository's own commands were left on
3.12: `.config/mise/config.toml` passes `--python 3.12` to every `uv` verb and pins
`python = "3.12.16"`, its comment says Python stays on the 3.12 line, and `README.md` and
`CONTRIBUTING.md` show `uv run --python 3.12 …`. On 2026-12-12 `mise run check` on `dev` stops before
any test: `uv sync` refuses, "The requested interpreter resolved to Python 3.12.16, which is
incompatible with the project's Python requirement: '==3.14.*'". Every gate that starts with the
repository's check, the proof included, is blocked by the same refusal, and the two forge CI
workflows run `mise run bootstrap`, so their runs stop the same way.

## What Changes

- `.config/mise/config.toml` drops `--python 3.12` from its `bootstrap`, `check:dependencies` and
  `check` commands, pins `python = "3.14.11"`, states in its comment that the line is the one
  `requires-python` declares, and `.config/mise/mise.lock` follows.
- `README.md` and `CONTRIBUTING.md` show the `uv run --frozen --offline …` commands a person runs.
- The Changelog's `Unreleased` section records the repair.

Out of scope: the filmkit pin, which stays `v0.45.0`; every package in `uv.lock` and
`package-lock.json`; the Python declaration in `pyproject.toml`; the films' content, scripts, casts,
picture and sound; an edition, a tag or a release.

The next edition adopts filmkit `v0.46.0`, as the owner decided on 2026-12-12 (「等下一版」). That
release reads the package date of each edition from `release.date` in the edition's script, so the
adopting Change declares it in both scripts before it moves the pin; declaring it on `v2.0.0` now
would make the published release record and its review stale, and would rebuild, re-review and
re-publish a version already tagged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The films, their build and their checks behave as before; only the interpreter the repository's
own commands select changes, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock`, `README.md`, `CONTRIBUTING.md` and
`CHANGELOG.md`. No source, test, gate or CI file changes: both workflows already call the repository's
tasks. The Change lands on `dev`, `main` follows as its mirror, and it cuts no release. `tasks.md` is
the sole progress ledger.
