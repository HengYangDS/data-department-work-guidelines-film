# Proposal: deliver the redrawn picture

## Why

The Change `redraw-the-picture-shot-by-shot` landed on `dev` at `9093032` and redrew every scene of
both editions shot by shot (composed picture sha256 `4e0bfca5…`); its full proof passes. The
published `v2.1.0` films and their release record bind the earlier picture: `content/release.json`
names 41 picture source files that no longer exist and 37 whose hash differs, and the `v2.1.0`
review binds the `v2.1.0` media and composition. The film cannot be released as it stands.

## What Changes

- `content/source-manifest.json` moves its commit from `019e53b92b…` to its counterpart
  `0e8b96e30bff7219e57fc9e31cbaf677d24c8508` in the guidelines repository's rewritten history
  (guidelines DR-0013); the nine documents are byte-identical and their SHA-256 digests are
  unchanged. The old commit answers `not our ref`, so `filmkit supply` cannot fetch it.
- Both editions are rebuilt on filmkit 0.53.0 from the landed narration takes (no new synthesis):
  narration restated, assembly, captions, picture, picture gates, renders, validation, comparison,
  packaging and scanning; `mise run check` and a full proof pass on the lane's head.
- The 13 spots the geometry-check reported as faint during speech (zh: scenes 03, 05, 07, 09, 14,
  17, 26, 27, 28, with 05 twice; en: scenes 02, 05, 14, 17) are fixed in the picture sources' shot
  timing only: each affected shot cuts, or its first bright mark arrives, on the word that names
  it. The owner approved the fix on 2026-12-28 14:31. No script, voice, mark or name changes.
- Round 0's independent review found the redrawn picture replaced the items of a spoken list (zh
  39 material findings, en 2). The picture sources are fixed so a spoken list keeps every named
  item at full contrast until its stage cut and leaves whole, and declares its `set` for filmkit's
  list gate; the owner approved the fix on 2026-12-28. No script, voice, mark or name changes.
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

- `VERSION`, `CHANGELOG.md`, `README.md`, `content/release.json` (written by `filmkit release`),
  `content/source-manifest.json` (the commit pin only), the eleven picture scene files whose
  shot timing moved (scenes 02, 03, 05, 07, 09, 14, 17, 26, 27, 28), and the picture scene files
  whose spoken lists change.
- Generated output under `build/` only; the tracked tree holds sources and the release record.
- Out of scope: any change to the script, voice, declared chapters or the picture's marks and
  names (their placement follows the list fix where a list must show its items together); another
  engine release; the ETHOS pin, which the rebind Changes carry.
