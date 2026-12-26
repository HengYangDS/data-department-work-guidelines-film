# Tasks: deliver the declared edition

## 1. Build on filmkit 0.53.0

- [ ] 1.1 `filmkit supply` installs the pinned browser build and the three speech models below the
      lane's `build/runtime/tool-cache/` (host ticket). Done when every part checks against its
      pinned SHA-256.
- [ ] 1.2 `filmkit build compose-picture check` passes on the pinned engine (light). Done when
      `check` reports no finding.
- [ ] 1.3 `filmkit narrate --edition all` restates both editions from the landed takes (host
      ticket). Done when the run reports `takes_generated` 0 and every thought settled on its
      landed take.
- [ ] 1.4 Light stages run fresh: `select`, `assemble`, `check-sound`, `stage-picture`,
      `stage-picture-uncaptioned`, `prove-captions`, `entry`, `geometry-check`,
      `player-check-cover`, `validate-picture`, both editions. Done when each ends 0.
- [ ] 1.5 Heavy stages run fresh under host tickets: `check-picture:zh`/`:en`,
      `render-picture` (captioned and uncaptioned, both editions), `qualify-renderer`,
      `compare-pictures`, `package-film`, `scan-film`. Done when `filmkit verify` reports every
      node fresh and passed and every byte accounted for.

## 2. Review

- [ ] 2.1 `filmkit review prepare` writes a round for the rebuilt media; reviewers on Opus score
      both editions against the declared dimensions and levels; `filmkit review record` qualifies.
      Done when every dimension is at least 95, the mean at least 95, every level passes and no
      material finding remains.

## 3. Delivery and release record

- [ ] 3.1 `VERSION` holds 2.1.0; `CHANGELOG.md` dates its heading 2026-12-26 above an empty
      `[Unreleased]` heading; `README.md` names `v2.1.0` as the current edition and its download
      example; the Markdown check passes.
- [ ] 3.2 `filmkit deliver` fills `~/Movies/ddwg-introduction-film` and reads every file back;
      `filmkit release` writes `content/release.json` and stages the assets under
      `build/artifacts/release/`. Done when both end 0 and the staged assets' `SHA256SUMS` reads
      back.
- [ ] 3.3 `mise run check` and a full proof pass at the archive head, each under one host ticket.
      Done when both end 0 and their records are kept under `build/evidence/deliver-the-declared-edition/`.

## 4. Land and publish

- [ ] 4.1 Archive the Change, land it and close out; `ethos land --release` cuts the signed tag
      `v2.1.0`; `ethos publish` sends `dev`, `main` and the tag to GitHub; `filmkit publish v2.1.0`
      creates the release page and its assets. Done when each is read back and the hosted runs
      pass.
