## Context

`dev` at `28f7a238` holds the supply rows this repository owns. Each is read against its registry on
2026-12-14 and held for 24 hours by `.config/mise/config.toml`, `pyproject.toml` and `.config/npm/npmrc`
before it is taken.

## Goals / Non-Goals

**Goals**

- Node, uv and the CI's Mise move to the latest stable releases that are at least 24 hours old.
- Every hold names its cause and what would lift it.

**Non-Goals**

- The film's picture, scripts and narration: untouched.
- `python`: stays on the line `pyproject.toml` declares (`>=3.14,<3.15`), read from that file.

## Decisions

- **Node 26.15.0, read from `https://nodejs.org/dist/index.json`** — the newest non-prerelease, dated
  2026-12-07, seven days past the hold.
- **uv 0.13.15, read from `astral-sh/uv`'s latest release** — published 2026-12-12T10:36Z, two days past it.
- **Mise 2026.12.7, read from `jdx/mise`'s latest release** — published 2026-12-12T11:45Z. This is the Mise
  the hosted job installs; the host's own Mise belongs to Homebrew, not to this repository.
- **Held: `jdx/mise-action`.** The latest tag is v5.6.1, published 2026-12-14T01:29Z, three hours before this
  Change was written, so it waits until 2026-12-15T01:29Z; and the workflow file it appears in is ETHOS's
  projection of `.config/ci/verification.toml`, whose commit pin the archived Change
  `2026-12-09-move-supply-to-latest-stable` records as moving only through an ETHOS release, because a hand
  edit drifted the projection. Both causes are our own code, so this row is work for an ETHOS release, not a
  wait; when that release moves the pin to v5.6.0, this repository takes it with its next rebind.
- **Held: `@puppeteer/browsers` 3.3.2 and `puppeteer-core` 26.1.0.** `package.json` pins the pair this film's
  engine runs; filmkit 0.45.0's `released.json` pins 3.3.1 and 26.0.0. Moving them here first would leave the
  film and its engine on different pairs, so they move with a filmkit release that pins the newer pair, and
  this film adopts it then.

## Risks / Trade-offs

- **A tool move that the engine does not expect.** The engine reads its tools through the repository's lock,
  never from the PATH; the checks below run under the moved lock, and the film's output is not rebuilt here.
- **The projection.** `mise_version` moves first and the workflow is regenerated through ETHOS; a check that
  reports the projection conforming is what proves the two agree.

## Acceptance

- `mise lock --check` passes and `mise install --locked` puts Node 26.15.0 and uv 0.13.15 on the lane's path.
- `ethos lane project --check` reports the projection conforming after the move.
- The repository's own check passes on the lane.
- The three holds above are recorded with their cause and their lift.
