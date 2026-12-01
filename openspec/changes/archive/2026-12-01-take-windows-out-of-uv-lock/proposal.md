## Why

On 25 November 2026 the owner removed Windows support, from CI and in every other respect, from
every repository that ETHOS governs (item C-11 of the maintainer's record of the owner's words,
relayed by ETHOS's governance). The rebind to ETHOS 0.2.0-beta.12 took Windows out of the ETHOS pin
and the Mise lock, and its recorded scope left out two other places that name Windows: uv's lock,
`uv.lock`, and the commented example of `openspec/config.yaml`. filmkit removed both in 0.34.1, and
the ETHOS introduction film in its commit `dffe802`. On 1 December 2026 the owner said, as ETHOS's
governance relayed it, that Windows dependencies should be cleaned out completely (item C-18), which
the maintainer reads as reaching every lock of the films.

At `697f793` uv solves the lock for every platform: `uv.lock` holds 139 Windows wheels, three
`sys_platform == 'win32'` markers and `colorama`, which only Windows needs.

## What Changes

- `pyproject.toml` declares `environments = ["sys_platform != 'win32'"]` under `[tool.uv]`, with a
  one-line comment, as filmkit declares it.
- uv writes `uv.lock` again, offline and without upgrading: the 139 Windows wheels, the three markers
  and `colorama` leave it, and every other package keeps its version.
- `openspec/config.yaml` loses the commented example that names Windows.
- The Changelog's `Unreleased` section records the removal.

Out of scope: the films' content, picture and sound, an edition, a tag or a release; any version in
the lock, filmkit's tag and the speech engine's hold among them; npm's lock, whose optional Windows
builds of esbuild and sharp wait on ETHOS's answer to whether they count as Windows dependencies;
the Python line, the ETHOS pin, the generated CI files and the hosted job's Mise.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The films, their build and their checks behave as before, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `openspec/config.yaml` and `CHANGELOG.md`. No source, test, gate or CI
file changes. Outside Windows the lock installs the same packages at the same versions, so the films'
build environment stays as it is, and no film is rebuilt. The Change lands on `dev`, `main` follows
as its mirror, and it cuts no release. `tasks.md` is the sole progress ledger.
