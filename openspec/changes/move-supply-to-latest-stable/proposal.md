## Why

The DDWG introduction films stay frozen: by the owner's direction of 17 November 2026 their sources
change only with a new edition, and the films of 1.3.1 stay as released. As it did for the move of
the hosted job's Mise on 26 November 2026 (item D-71), the freeze yields for this move of the supply
alone: one Change, landed on `dev`, with no edition, no tag and no release.

On 29 November 2026 the owner directed that every third-party pin of each repository that ETHOS
governs move to its latest stable release at the 24-hour release age, each repository in its own
lane (item C-17 of the maintainer's record of the owner's words, relayed by ETHOS's governance,
which heard his confirmation). Three kinds of pin stay by his direction: the Python interpreter
stays on its 3.12 line, and its move to 3.14 is a Change of its own; the ETHOS pin and the files
that ETHOS generates from the declaration move only with a new ETHOS binding; and filmkit, the
films' own engine, stays at the tag the lock pins.

Read on 29 November 2026 against PyPI, npm, Node's release index, the GitHub releases of uv and
Mise and python.org's releases, with every release younger than 24 hours left out, five pins have a
later stable release: uv, coverage, fontTools, puppeteer-core and @puppeteer/browsers. Node
26.13.1, Python 3.12.16, hatchling, pytest, pytest-cov, pytest-reportlog, esbuild, GSAP and
Prettier are already at theirs. Of the third-party identities that the tracked files pin outside
the manifests, two have a later release, and both stay: the Chrome build that HyperFrames declares
(design decision 2) and IBM Plex Sans (design decision 4).

## What Changes

- `.config/mise/config.toml` pins uv 0.13.10 (from 0.13.7), and native `mise lock` writes Mise's
  lock again.
- `pyproject.toml` pins, in the `dev` group, coverage 7.17.5 (from 7.17.0) and fontTools 4.69.1
  (from 4.68.0); `uv lock --upgrade` writes uv's lock again with every package at the newest release
  its declarations admit, filmkit at the same commit.
- `package.json` pins puppeteer-core 25.19.0 (from 25.17.0) and @puppeteer/browsers 3.3.0 (from
  3.2.7); `npm install` and then `npm update` write npm's lock again.
- `NOTICE` names the two npm packages at their new versions, and the Changelog's `Unreleased`
  section records the move.

Out of scope: the films' content, picture and sound, an edition, a tag or a release; filmkit, and
with it HyperFrames 0.9.46, its Chrome build and the undici override (design decision 2); the speech
engine's hold of mlx-audio 0.5.8 and MLX 0.32.3 (design decision 3); the fonts (design decision 4);
the Python line, the ETHOS pin, the generated CI files and the hosted job's Mise.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The films, their build and their checks behave as before, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock`, `pyproject.toml`, `uv.lock`, `package.json`,
`package-lock.json`, `NOTICE` and `CHANGELOG.md`. No source, test, gate or CI file changes. Every
source of the films of 1.3.1 stays as it is; a later build runs on the moved supply and is judged by
the film's own reproduction standard. The Change lands on `dev`, `main` follows as its mirror, and
it cuts no release. `tasks.md` is the sole progress ledger.
