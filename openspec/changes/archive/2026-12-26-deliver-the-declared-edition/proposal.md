## Why

The owner judged the declared chapter's picture deliverable on 2026-12-26 11:48 CST (owner-words
D-270, 「可以交付」), after seeing the lowest luma-PSNR frames beside the release `v2.0.0` picture
(zh 19.23 dB at 356.017 s, en 18.79 dB at 337.850 s; median zh 24.47 dB, en 24.08 dB).

The film's `dev` carries filmkit 0.53.0 and the declared chapter `boundaries` (Changes
`declare-the-boundaries-chapter` and `adopt-filmkit-0-53-0`), but its stages were last recorded
under filmkit 0.49.1, so `filmkit plan` calls every node stale, and the published `v2.0.0` review
binds the `v2.0.0` media and composition. The film cannot be delivered or released as it stands.

## What Changes

- Both editions are rebuilt on filmkit 0.53.0: supply, narration restated from the landed takes
  (no new synthesis), assembly, captions, picture, picture gates, renders, validation, comparison,
  packaging and scanning; `mise run check` and a full proof pass on the lane's head.
- A composite review round binds the rebuilt media and the declared composition, and the
  film-media gate verifies it.
- The edition is delivered (`filmkit deliver`) to `~/Movies/ddwg-introduction-film`, its release
  record is written and its assets staged (`filmkit release`), `VERSION` moves to 2.1.0 with the
  CHANGELOG heading dated and the README naming `v2.1.0` as the current edition.
- The release is cut (`ethos land --release`, signed tag `v2.1.0`), published to GitHub
  (`ethos publish`), and its assets published (`filmkit publish v2.1.0`).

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
