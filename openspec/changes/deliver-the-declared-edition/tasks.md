# Tasks: deliver the declared edition

## 1. Build on filmkit 0.53.0

- [x] 1.1 `filmkit supply` installs the pinned browser build and the three speech models below the
      lane's `build/runtime/tool-cache/` (host ticket). Done when every part checks against its
      pinned SHA-256. Ticket 97768: exit 0, 12:42:46.
- [x] 1.2 `filmkit build compose-picture check` passes on the pinned engine (light). Done when
      `check` reports no finding. Ran at nice 10: ok, no finding.
- [x] 1.3 `filmkit narrate --edition all` restates both editions from the landed takes (host
      ticket). Done when the run reports `takes_generated` 0 and every thought settled on its
      landed take. Ticket 93939: `takes_generated` 0, 206/206 thoughts on first take, both editions.
- [x] 1.4 Light stages run fresh: `select`, `assemble`, `check-sound`, `stage-picture`,
      `stage-picture-uncaptioned`, `prove-captions`, `entry`, `geometry-check`,
      `player-check-cover`, `validate-picture`, both editions. Done when each ends 0. All ran fresh (geometry-check in ticket 34346; the rest at nice 10 or in their tickets).
- [x] 1.5 Heavy stages run fresh under host tickets: `check-picture:zh`/`:en`,
      `render-picture` (captioned and uncaptioned, both editions), `qualify-renderer`,
      `compare-pictures`, `package-film`, `scan-film`. Done when `filmkit verify` reports every
      node fresh and passed and every byte accounted for. Tickets 34346, 92169, 43531, 56553, 49385, 13517, 27014, 35122; `filmkit verify` pass, 0 refusals.

## 2. Review

- [x] 2.1 `filmkit review prepare` writes a round for the rebuilt media; reviewers on Opus score
      both editions against the declared dimensions and levels; `filmkit review record` qualifies.
      Done when every dimension is at least 95, the mean at least 95, every level passes and no
      material finding remains. Round 0 (zh 96.2; en 97.3, material EN-26, note EN-27) led to
      `f20613d` and a fresh rebuild; round 1 recorded zh 96.2 (lowest dimension 95) and en 98.7
      (lowest 96), every level passes, 0 material.

## 3. Delivery and release record

- [x] 3.1 `VERSION` holds 2.1.0; `CHANGELOG.md` carries the 2.1.0 text under `[Unreleased]` with
      the review figures as fields, and `filmkit release` fills its dated heading above an empty
      `[Unreleased]` heading; `README.md` lists `v2.0.0` among the record-only pages, reads the
      release from `v$(cat VERSION)` in its download example and quotes the recorded review scores
      96.2 and 98.7; the Markdown check passes. Release wrote `## [2.1.0] - 2026-12-27` with 96.2,
      98.7, 95, 21 Chinese and 4 English notes; `npm run format:markdown:check` passed.
- [x] 3.2 `filmkit deliver` fills `~/Movies/ddwg-introduction-film` and reads every file back;
      `filmkit release` writes `content/release.json` and stages the assets under
      `build/artifacts/release/`. Done when both end 0 and the staged assets' `SHA256SUMS` reads
      back. Deliver: ok, pass, 3 pages; release: ok, 21 assets, `content/release.json` version
      2.1.0; `shasum -a 256 -c SHA256SUMS` OK on all 21; films read Version 2.1.0.
- [x] 3.3 `ethos status` reports no required gap: `ethos lane repair-paradigm --apply` adds the
      shared derived-measures rule to `openspec/config.yaml`, the line the rebind Change carries.

## Workflow follow-up

- Run `mise run check` and a full proof under host tickets at the archived head; done when both
  end 0 and their records stay under `build/evidence/deliver-the-declared-edition/`.
- Land and close out this Change; `ethos land --release` cuts the signed tag `v2.1.0`;
  `ethos publish` sends `dev`, `main` and the tag to GitHub; `filmkit publish v2.1.0` creates
  the release page and its assets; done when each is read back and the hosted runs pass.
