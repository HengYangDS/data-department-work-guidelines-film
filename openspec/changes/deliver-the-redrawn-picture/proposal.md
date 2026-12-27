# Proposal: deliver the redrawn picture

## Why

The Change `redraw-the-picture-shot-by-shot` landed on `dev` at `9093032` and redrew every scene of
both editions shot by shot (composed picture sha256 `4e0bfca5…`); its full proof passes. The
published `v2.1.0` films and their release record bind the earlier picture: `content/release.json`
names 41 picture source files that no longer exist and 37 whose hash differs, and the `v2.1.0`
review binds the `v2.1.0` media and composition. The film cannot be released as it stands.

## What Changes

- Both editions are rebuilt on filmkit 0.53.0 from the landed narration takes (no new synthesis):
  narration restated, assembly, captions, picture, picture gates, renders, validation, comparison,
  packaging and scanning; `mise run check` and a full proof pass on the lane's head.
- A new review round binds the rebuilt media and the redrawn composition, and the film-media gate
  verifies it.
- The edition is delivered (`filmkit deliver`) to `~/Movies/ddwg-introduction-film`, its release
  record is written and its assets staged (`filmkit release`), `VERSION` moves to 2.2.0 with the
  CHANGELOG entry for the redraw and the README naming `v2.2.0` as the current edition.
- The release is cut (signed tag `v2.2.0`), published to GitHub, and its assets published
  (`filmkit publish v2.2.0`).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

No spec delta: the film's contracts (`film-production`, `film-publication`, `film-reproduction`,
`film-engine`) already state what a delivered edition must meet; this Change meets them.

## Impact

- `VERSION`, `CHANGELOG.md`, `README.md`, `content/release.json` (written by `filmkit release`).
- Generated output under `build/` only; the tracked tree holds sources and the release record.
- Out of scope: any change to the script, voice, declared chapters or picture sources; another
  engine release; the ETHOS pin, which the Change `rebind-ethos-0-3-0-beta-2` carries.
