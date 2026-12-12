## Context

See [proposal.md](proposal.md). filmkit 0.45.0's packager wrote its own run's clock into each
film's `creation_time` and QuickTime CreationDate, so packaging one unchanged edition twice gave
two films that differed in those microseconds. 0.46.0 carries `make-packaging-digest-stable`: the
creation value is the edition's declared `release.date` at `00:00:00Z`, and a script that declares
none, or a value that is not a date, refuses to package, naming the script and the key
(`src/filmkit/delivery/packaging.py:339-360` at `v0.46.0`).

This film released edition 2.0.0 on 2026-12-11 (tag `v2.0.0` on `cecb83f`). Its
`content/release.json` records 21 film-bound sources by SHA-256, both scripts among them, and the
comparison refuses before comparing any layer when one of them differs
(`src/filmkit/delivery/reproduction.py:258`, `:646-653`). The published review binds the script's
bytes and the delivered films' bytes (`src/filmkit/delivery/verification.py:317-325`).
`filmkit release` writes the record only after a current review, and the comparison refuses an
asset that differs from the record.

So a declaration in the scripts makes edition 2.0.0's record and review stale at once:
`tests/delivery/test_release.py::test_the_film_bound_sources_hold_the_bytes_the_release_records`
fails, and `filmkit verify --release` refuses. The engine's design states that a rebuild
reproduces an edition rather than creating one, and that a film packaged by 0.46.0 differs from an
earlier one in those two tags alone. The film can declare the date only for an edition it builds
and reviews, never for the edition already published.

The repository's own check also does not run on the Python it declares. `requires-python` reads
`>=3.14,<3.15` since 2.0.0 (`pyproject.toml:5`), while `.config/mise/config.toml` still asks `uv`
for `--python 3.12` and pins `python = "3.12.16"`, so `mise run check` stops at `uv sync` with
"The requested interpreter resolved to Python 3.12.16, which is incompatible with the project's
Python requirement: '==3.14.*'".

## Goals / Non-Goals

**Goals:**

- The repository builds on `v0.46.0`, and each script declares its edition's release date.
- The edition that carries the declaration is rebuilt, reviewed, delivered and released under the
  reproduction standard, with its own record.
- The repository's tasks run the Python 3.14 that `requires-python` declares.

**Non-Goals:**

- Any change to the films' words, narration, picture, covers or publication content.
- Edition 2.0.0's tag, release pages and assets, which stay as released.
- Reopening edition 2.0.0's review; the new edition's own round covers its films.

## Decisions

1. **The declaration belongs to an edition this repository builds and reviews.** The record and
   the review hold the scripts' bytes, so the date cannot be added to a published edition in
   place. Rejected: re-recording version 2.0.0 at a new commit. Tag `v2.0.0` names
   `cecb83f`, whose record matches the released assets; a second tree claiming 2.0.0 would differ
   from those assets, and `filmkit release`'s docstring allows a version to be written again only
   so that a rebuilt edition can be recorded before its own tag, which a published tag is not.
   Rests on: the code and the record at `v2.0.0` and `v0.46.0`.
2. **The edition is 2.0.1, and its date is the day it is released.** The scripts state
   `2026-12-12`, the day planned for the release; the release run sets the day it is cut, before
   the build, because the date stands in the review's script and in the films. Rejected:
   `2026-12-11`, which is edition 2.0.0's day.
3. **The review is recorded again, and its content is the same.** The published review binds
   `script_sha256` and the delivered films' SHA-256, and the rebuilt films differ from 2.0.0's in
   the two packaging tags, so no published review covers them. No reviewed layer changes: the
   round reads the same words, readings, voice and picture, and is judged against the same floor.
   Rests on: `verification.py:317-325` and the Film Contract's list of reviewed layers.
4. **The comparison with 2.0.0 is the acceptance of this change's own claim.** An FFprobe of each
   rebuilt film against the published 2.0.0 film names only `creation_time` and
   `com.apple.quicktime.creationdate` as different, every other tag, stream, chapter and frame
   equal. The record written for 2.0.1 then passes `filmkit verify --release` against its own
   assets. Rests on: the 0.46.0 release's risk note and the reproduction standard.
5. **The reproduction requirement names the packaging labels it already excludes.** The engine's
   comparison keeps `encoder`, `creation_time` and `com.apple.quicktime.creationdate` out of the
   tags it compares (`reproduction.py:76-77` at `v0.46.0`), because they name the run or the
   release, not the film. The film's requirement said "tags" without that precision; 0.46.0 is
   the first release for which the difference is visible. Every other tag stays compared.
6. **The repository's tasks run the Python its manifest declares, in this Change.** Its check
   cannot run otherwise, and CI's own job stops at the same `uv sync`. Rejected: leaving it to a
   later Change, which would leave every check in this repository, and every hosted run, stopped
   on a floor the repository already declares.

## Risks / Trade-offs

- **A wrong date is written into every film, and the engine cannot know the true day.** The
  release run sets it on the day it is cut, before the build.
- **The review round costs hours.** `filmkit review prepare` builds the round's delivery folder
  and reads its players back in a browser before any reviewer reads a prompt.
- **A full rebuild costs hours of host time and GPU work**, under one host ticket.
- **2.0.1 is a public release whose films differ from 2.0.0's in the two packaging tags alone.**
  Its release note says so, and 2.0.0's pages stay untouched.

## Migration Plan

Pin, declare, bump `VERSION`, fix the tasks' Python, check, build, review, deliver, release,
compare, land. Rollback before the tag: revert this Change and keep 0.45.0. After the tag: 2.0.0's
assets and pages stay as released, and 2.0.1's release is what it is.
