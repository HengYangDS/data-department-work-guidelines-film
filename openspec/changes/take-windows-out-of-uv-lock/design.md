## Context

See [proposal.md](proposal.md). Unless `[tool.uv] environments` narrows it, uv solves `uv.lock` for
every platform its packages publish wheels for. At `697f793` the lock holds 53 packages; 139 of its
wheels are built for Windows (`win32`, `win_amd64` or `win_arm64`), and `pytest`, `tqdm` and `typer`
require `colorama` 0.4.6 only under `sys_platform == 'win32'`.

Two repositories show the form this Change follows:

- filmkit's `pyproject.toml` declares, since 0.34.1, `environments = ["sys_platform != 'win32'"]`
  under `[tool.uv]`, with the comment "The lock solves for every platform but win32, which the owner
  removed on 25 November 2026."
- The ETHOS introduction film's commit `dffe802`, task 2.4 of its December edition, made the same
  declaration with the same comment, let uv write its lock again, so that its Windows wheels, its
  three markers for Windows and `colorama` left it, removed the commented example from
  `openspec/config.yaml` and recorded the removal under `Removed` in its Changelog.

The film's dependency check, `mise run check:dependencies`, begins with
`uv lock --python 3.12 --check --offline`, which refuses a lock whose supported environments differ
from the declaration, then checks the frozen environment against the lock and npm's installed graph
against its lock.

## Goals / Non-Goals

**Goals:**

- `uv.lock` holds no Windows-only wheel, marker or package, and `pyproject.toml` declares it once, so
  that every later `uv lock` keeps it so.
- Every package that stays in the lock keeps its version, its source and its hashes.
- `openspec/config.yaml` names no Windows.

**Non-Goals:**

- Changing the films' content, picture or sound, cutting an edition, or tagging a release.
- Moving any package, filmkit, the speech engine's hold, the Python line or the ETHOS pin.
- npm's optional Windows builds, which wait on ETHOS's answer (see the proposal).
- Changing any source, test, gate or CI file.

## Decisions

1. **Windows leaves through `environments`, as filmkit and `dffe802` declare it.** Options: (a)
   delete the Windows wheels, the markers and `colorama` from `uv.lock` by hand; (b) declare
   `environments = ["sys_platform != 'win32'"]` under `[tool.uv]` and let uv write the lock. Chosen:
   (b). The declaration states the fact once, in the file a person edits; uv derives the lock from
   it, and the dependency check's `uv lock --check` refuses a lock that disagrees. (a) edits a
   generated file, and the next `uv lock` would bring Windows back. The comment is filmkit's and
   `dffe802`'s, word for word.
2. **No version moves.** `mise exec --locked -- uv lock --offline` writes the lock, with the uv
   0.13.10 that `.config/mise/config.toml` pins and without `--upgrade`. uv then keeps each version
   the existing lock records while the declarations still admit it; narrowing the platforms adds no
   requirement, and offline uv reads no index. filmkit's tag, the speech engine's hold of mlx-audio
   0.5.8 and MLX 0.32.3 and every pin stay as they are, and the 24-hour release age plays no part.
   The comparison of the two locks finds every remaining package at its version and source, its
   sdist and each kept wheel at the same hash, and no wheel removed but a Windows one:
   `build/evidence/take-windows-out-of-uv-lock/lock-comparison.txt` of the lane, SHA-256
   `01ec741161cdedfe61506eef8e6051b0016ec59ba998bd328e6b63a7801dbe5f`.
3. **The dependency check is the acceptance.** With the declaration and the base lock,
   `uv lock --check` refuses, as the environments changed; with the new lock the whole check passes,
   and the environment built from the base lock passes the frozen sync check unchanged, since only
   Windows installs a Windows wheel or `colorama`. The test of the engine the lock pins, in
   `tests/test_film.py`, passes on the new lock.
4. **The template's commented example goes, as in filmkit 0.34.1 and `dffe802`.** It is OpenSpec's
   example of a project context, a comment that guides no artifact, and it names Windows among the
   platforms a design must cover. The template's other comments stay.
5. **The Changelog states the removal once,** under `Removed` in `Unreleased`, after the entry for
   Windows in the Mise supply, worded as `dffe802`'s entry.

## Risks / Trade-offs

- [uv no longer resolves the lock for Windows] → Intended: the owner removed Windows, and the film
  builds on Apple silicon only.
- [A platform other than Windows needs a wheel the lock dropped] → Only Windows wheels and
  `colorama` leave; every wheel built for another platform stays at its hash (decision 2).
- [npm's lock keeps its optional Windows builds] → npm installs them only on Windows; if ETHOS counts
  them as Windows dependencies, they leave in a Change of their own.

## Migration Plan

Land the proposal, then the supply step and the Changelog step, run the repository's check, and
archive, prove and publish as the film's lanes do. To roll back, remove the declaration and let uv
write the lock again, in a new Change.
