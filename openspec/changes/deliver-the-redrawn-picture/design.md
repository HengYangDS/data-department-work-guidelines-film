# Design: deliver the redrawn picture

## Context

- `dev` at `9093032` carries the picture redrawn shot by shot (Change
  `redraw-the-picture-shot-by-shot`; composed picture sha256 `4e0bfca5…`), proven by the full proof.
  The published edition is `v2.1.0` (filmkit 0.53.0, declared chapters), whose media and review
  bind the earlier picture.
- The landed narration takes are in the canonical checkout's `build/evidence/editions`
  (`*/ear-first/recordings`, 3.7G); they are the bytes both editions restate from.
- The guidelines repository is republished from its rewritten history into new forge projects
  (guidelines DR-0013, Change `remove-generated-line-from-history`). Its new GitHub project has
  `refs/heads/dev` since 2026-12-28 13:32 CST; `content/source-manifest.json` pins
  `019e53b92b…`, which answers `not our ref`. Its counterpart in the rewrite,
  `0e8b96e30bff7219e57fc9e31cbaf677d24c8508`, fetches, and its nine member documents hash to the
  manifest's nine SHA-256 digests.
- filmkit 0.53.0 is the engine the film pins (`pyproject.toml`, `uv.lock`). `filmkit plan` in a
  fresh lane reports all 38 nodes stale: a lane's `build/` holds no stage record and no tool cache.
- A sibling lane (`rebind-ethos-0-3-0-beta-2`) moves the ETHOS pin and the `Unreleased` changelog
  on the candidate branch; this lane refreshes its base before landing.

## Goals / Non-Goals

**Goals:** both editions rebuilt with the redrawn picture on filmkit 0.53.0, reviewed, delivered and
released as `v2.2.0`.

**Non-Goals:** any change to the script, voice, declared chapters or picture sources; adopting
another engine release; the ETHOS pin; the narration text, cast and timing.

## Decisions

1. **Version 2.2.0.** The picture changes both films' bytes with no breaking change to the
   repository's contract, a minor bump. Reversible until the signed tag is cut.
2. **Build in the lane on 0.53.0, seeded from the canonical build.** The lane's
   `build/evidence/editions` receives the canonical `build/evidence/editions` (the landed takes)
   before `filmkit narrate`, so both editions restate from the same takes with no new synthesis.
   `filmkit supply` runs again because no lane's tool cache survives retirement.
3. **Light stages first, heavy stages each under a host ticket.** `filmkit build` refuses heavy
   stages until their light upstream stages are fresh: light stages run at nice 10 outside a
   ticket, heavy stages (`narrate`, `geometry-check`, `check-picture`, `render-picture`,
   `qualify-renderer`, `compare-pictures`, `package-film`, `scan-film`) each as the child of a
   host ticket.
4. **A new review round** against the rebuilt media and the redrawn composition; the `v2.1.0`
   review binds the `v2.1.0` media and does not cover the new picture. Reviewers run on Opus as the
   owner set for film reviewers; `filmkit review record` qualifies only with every dimension at
   least 95, mean at least 95, every level passing and no material finding.
5. **Move the source pin with this Change.** `content/source-manifest.json` changes only its
   `commit` to `0e8b96e3…`; the nine documents the films explain are byte-identical. A second
   active Change in the same lane would make the commit's active Change ambiguous, and the pin
   move is needed before the build can run.
6. **Delivery order.** `filmkit deliver` to `~/Movies/ddwg-introduction-film` → `filmkit release`
   writes `content/release.json` and stages assets under `build/artifacts/release/` → commit →
   `mise run check` and full proof at the archive head → land and close out → the signed tag
   `v2.2.0` cut by `ethos land --release` → `ethos publish` sends branches and tag to GitHub →
   `filmkit publish v2.2.0` publishes the release page and its assets → read back.

## Risks / Trade-offs

- Rendering four films is the long pole; the host queue may delay tickets.
- A review that does not qualify holds the release; the film stays at `v2.1.0` published.
- The sibling rebind lane changes `.config/mise/config.toml`, `CHANGELOG.md` and the lockfiles on
  the candidate; this lane touches only its own files and refreshes its base before landing.
