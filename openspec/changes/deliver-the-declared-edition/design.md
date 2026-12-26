# Design: deliver the declared edition

## Context

- Owner-words D-270 (2026-12-26 11:48 CST, 「可以交付」): the declared chapter `boundaries` on
  `kiwi` may be delivered.
- filmkit 0.53.0 is the engine the film pins (`pyproject.toml`, `uv.lock` at `df2e7f6d`); the
  declared chapter is in `picture/film/declared/`; the published edition is `v2.0.0` on 0.49.1.
- `filmkit plan` in the canonical checkout reports all 38 nodes stale: the stage records name
  engine 0.49.1 and the canonical build holds no 0.53.0 stage record. The landed narration takes
  (`build/evidence/editions/*/ear-first/recordings`) are in the canonical build and are the bytes
  the narration restates from.

## Goals / Non-Goals

**Goals:** both editions rebuilt on filmkit 0.53.0, reviewed, delivered and released as `v2.1.0`.

**Non-Goals:** any change to the script, voice, declaration or picture sources; adopting another engine release.

## Decisions

1. **Version 2.1.0.** The edition changes both films' bytes (chapter 05–07 declared picture; the
   caption band) with no breaking change to the repository's contract, a minor bump. Reversible
   until the signed tag is cut.
2. **Build in the lane on 0.53.0, seeded from the canonical build.** The lane's `build/` receives
   the canonical `build/evidence/editions` (the landed takes) before `filmkit narrate`, so both
   editions restate from the same takes with no new synthesis. `filmkit supply` runs again because
   no lane's tool cache survives retirement.
3. **Light stages first, heavy stages each under a host ticket.** `filmkit build` refuses heavy
   stages until their light upstream stages are fresh: light stages run at nice 10 outside a
   ticket, heavy stages (`narrate`, `check-picture`, `render-picture`, `qualify-renderer`,
   `compare-pictures`, `package-film`, `scan-film`) each as the child of a host ticket.
4. **A new composite review round** against the rebuilt media and the declared composition; the
   `v2.0.0` review binds the `v2.0.0` media and does not cover the new picture. Reviewers run on
   Opus as the owner set for film reviewers; `filmkit review record` qualifies only with every
   dimension at least 95, mean at least 95, every level passing and no material finding.
5. **Delivery order.** `filmkit deliver` to `~/Movies/ddwg-introduction-film` → `filmkit release`
   writes `content/release.json` and stages assets under `build/artifacts/release/` → commit →
   `mise run check` and full proof at the archive head → land and close out → the signed tag
   `v2.1.0` cut by `ethos land --release` → `ethos publish` sends branches and tag to GitHub →
   `filmkit publish v2.1.0` publishes the release page and its assets → read back.

## Risks / Trade-offs

- The rebuild produces new media hashes (declared chapter, caption band, engine 0.53.0); a review
  that does not qualify holds the release, and the film stays at `v2.0.0` published.
- Rendering four films is the long pole; the host queue may delay tickets.
