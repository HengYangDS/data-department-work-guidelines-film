Every heavy command named here — the supply, the build, the repository's check and the reviews'
measurement — runs as the child of one host ticket, `ethos host run --wait <seconds> --root <lane>
-- <command>`, queued under the host rules. The evidence named here is in
`build/evidence/adopt-the-december-edition/` of the lane.

## 1. Engine and packages

- [x] 1.1 Pin filmkit `v0.44.1` in `pyproject.toml` and `uv.lock`, by its tag and commit (design
      decision 3). Done when `uv.lock` names `v0.44.1` and the release's commit, the frozen install
      reports `0.44.1`, and `git grep -n filmkit -- pyproject.toml` names no other source.
- [x] 1.2 Declare the npm packages at the versions the release names (design decision 3). Done when
      `package.json` and `package-lock.json` hold those versions and the dependency check passes.

## 2. Source

- [x] 2.1 Record the guidelines at `v10.3.0` in `content/source-manifest.json`: commit
      `019e53b92b0657061fe2939d20707535d72d5019`, its documents' digests, the growth page included
      (design decision 6). Done when the manifest names that commit and `filmkit concepts` passes
      against it, with every concept the film names found.

## 3. Content

- [x] 3.1 Write `content/zh/film-script.json` and `content/en/film-script.json` as the two copies'
      `chapters` and `segments` concatenated, everything else unchanged (design decision 2). Done
      when each script holds 29 segments in 11 chapters, every segment names a chapter the script
      holds, and the loader accepts both.
- [x] 3.2 Write each edition's `readings.json`, `pronunciation.json` and `voice-reference.json` as
      the copies' union by key (design decision 2), removing any entry the check names as stale with
      the reason recorded in the evidence. Done when every key of either copy is present or its
      removal is named, and the check's reading and pronunciation gates pass.
- [x] 3.3 Write `content/film.toml` from the copies' identical tables, with the caption terms as
      their union, the 13 heard records, the 2 English rate exceptions and the 9 wrapping
      exceptions; replace `credits_and_deliverable_craft`'s "whole multiple of five minutes" with
      the edition's own runtime, and quote the shared definition of 信、达、雅 in the review's text
      (design decisions 2, 3, 4, 7 and 9). Done when the declaration loads, each item's count is
      recorded in the evidence, and no review text carries a paraphrase of the definition.
- [x] 3.4 Write `content/concepts.toml` from the ch6-11 copy's entries, its draft comment corrected;
      keep the entry page and the review prompt, and remove the current 1.3.1 tree, its
      `content/release.json`, `content/narration.md` and `content/en/narration.md` included (design
      decision 5). The edition's own record is written by `filmkit release` at that place after its
      review; this Change writes none. Done when the tree holds exactly the files the loader names,
      and `filmkit check` refuses neither a narration copy nor a missing file.
- [x] 3.5 Follow the release's places and fields in `tests/test_film.py` and the narration golden
      receipts (design decision 10). The release manifest's tests stand only after `filmkit release`
      writes the record and skip with that reason until then (design decision 5). Done when the
      repository's Python tests pass on the new declaration.

## 4. Contract and history

- [x] 4.1 State in `AGENTS.md`'s Film Contract that each edition lasts as long as its narration,
      rounded up to a whole second and at most 1800 seconds (design decision 4), and name the
      release's own steps in `AGENTS.md` and `README.md` where the retired `mise run film:*` tasks
      stood (design decision 11). Done when the sentence stands, neither file names a task the
      configuration no longer declares, and the prose gate passes.
- [x] 4.2 Record the edition in `CHANGELOG.md` under `Unreleased`. Done when the Markdown checks
      pass.
- [x] 4.3 Bring every tracked text that describes the edition to it: `README.md`, `CONTRIBUTING.md`, each
      script's release texts, the player summaries in `content/film.toml` and `VERSION`, the release texts and
      the version at the owner's word on the round-0 sheet. Done when no tracked text names the 1.3.1 edition's
      runtime, chapters, examples or version. Read 9 December: `VERSION` holds 2.0.0; both scripts' release
      blocks and `content/film.toml`'s two player summaries carry the approved texts; the README's two
      statements that name the current edition (`v1.3.1`) and the download example change with the release
      itself, when 2.0.0 becomes the published edition. At the release on 10 December: the README names `v2.0.0` as the current editions, its download example reads `v2.0.0`, its review paragraph carries round 2's scores (Chinese 96.9 with every dimension at 95 or above and no material finding; English 98.5, narration performance 94 on EN-21, carried by filmkit's `let-narration-converge`), and the sentence that the edition is released after its own review is gone. `CONTRIBUTING.md`'s rebuild section now names the release's own commands — `filmkit supply`, `narrate --edition all`, `build all`, `verify --release`, `deliver` and `release` — where the `mise run film:*` tasks the configuration no longer declares stood.

## 5. Build

- [x] 5.1 Run the supply step, then build both editions — narration where a text changed,
      assembly, picture and both previews — each heavy run under its own host ticket. The two
      copies' `recordings/` trees are placed under the lane's `build/` first, so the narration
      carries every unchanged take across the merged parts' digests (design decision 12). Done when
      every step ends 0, each edition's assembled runtime and its two previews' runtimes are
      recorded in the evidence, and each is no longer than 1800 seconds.
- [x] 5.2 Run the repository's check on the lane's head, as the child of one host ticket. Done when
      it passes and the test counts are recorded here.
- [x] 5.3 Land the edition's picture modules and bundle (design decisions 13 and 14). Done when
      `picture/film.js` is exactly the bundle of `picture/film/`, every module copied from the tree
      that produced the tracked December bundle, and every authored file of the tree is at most 500
      effective lines by the gate's own measure — `case/objects.js`, `scenes/f02`, `scenes/f07` and
      `scenes/f25` were split for that, and the paint trace of both editions is equal to the trace
      taken before the split (`paint-trace.txt`). On 10 December the proof's `native-static` gate,
      run for the first time on this tree, named 102 dead bindings across the modules, 15 more in
      the bundle they compose, and two `window` uses the lint policy did not declare; each binding
      was removed with nothing else changed, the bundle recomposed, the policy now names
      `framing/screen.js` as a browser module, and the picture tests stayed at 22 pass and 7
      skipped (`lint-cleanup.md`).
- [x] 5.4 Record what `filmkit verify --technical-only` reads after the split, and what it means
      for this Change's review. Done when each refusal is attributed in the evidence: the four
      `stage-picture` records and the `check-picture` records are stale against the rebuilt
      `picture/film.js`; `geometry-check` and `player-check-cover` are behind it; `check-sound:zh`
      is stale because its run ended `refuse` on thought 25.5; `check` and `entry` are stale
      because `content/index.html` and the `picture/` tree changed; and the render, validate,
      compare, package and scan nodes have no record because `check-picture` refuses. 14 refusals
      at 12:05, after 6.1's answers (`verify-after-review.txt`, `review-prepare-refusal-after-review.txt`).
      The edition's review (6.2) therefore cannot open until the picture work's Change makes
      `check-picture` pass, which the proposal already leaves to it.

## 6. Review

- [x] 6.1 Give the Change one independent review before its archive, by a reviewer that has not seen
      it (`ocr` or a fresh session), and answer each finding in the Change or in its code. Done when
      every finding's answer is recorded. Both kinds ran: `ocr` twice (`cff8d6e..HEAD`, 29 and 5
      findings, each run `partial`) and a fresh session (8 findings, none blocking). Every finding
      is answered in `build/evidence/…/review-answers.md`; 6 were refuted from the pinned release's
      own code, 21 changed in the code, 7 left to the picture work's Change with the reason, and
      the duplicated helpers stay as design decision 14 declares them.
- [x] 6.2 Open the edition's own review after the rebuild, with the record's 信、达、雅 levels and
      floors. Done when every level passes with each dimension at its floor and no material
      finding, or each finding left open is named with the Change that carries it — the picture
      findings of the four previews belong to the picture work's Change, and the release waits for
      them. Both editions' round-2 reviews ran on Opus on 10 December over the packaged films of
      `build/artifacts/review/round-2/` (`build/evidence/reviews/round-2/zh-review.md` and
      `en-review.md`). zh: overall 96.9, every dimension at or above 95, no material finding, every
      finding a note. en: overall 98.5, no material finding; narration_performance stands at 94 on
      EN-21 (27.14 at 7.5 syllables a second, round 1's EN-08). Round 3, opened after the dead
      bindings were removed and both editions rebuilt, returned the same two scores on the new
      films. The record refused both rounds on that one dimension: a level fails while a dimension
      it holds is below the floor, whether its finding is a note or not. The owner answered
      「重录 27.14」 (D-149) and left the choice of take to this session (D-150); thought 27.14 was
      re-recorded with seed 115570, the slowest natural take the audition passed, and both editions
      were rebuilt on it. Round 4 judged the new media (`round-4-prep/changes.md`): Chinese 96.3, 雅 refused on two minor picture findings present since round 3 (N24 at 23.5, N25 at 28.8); English 98.2, 达 refused on EN-21 alone (27.14 at 7.06 syllables a second). N24, N25 and the English note EN-26 are repaired in the picture (`fb7cce4`, `47a68bd`); EN-21 waits for filmkit's `control-the-speaking-rate` (owner-words D-155, D-156), after which both editions are rebuilt and round 5 opens. The 25.5 ending is closed here, not carried forward: measured on 8 December, the join
      took no part (every join of segment 25 released 0 samples) and the take passed `ending()` only
      on 4.06 ms of end dither, so a re-record of that thought was the repair; the engine's take
      criterion counting that dither as sound is a defect of `filmkit`'s `decay` and `ending`, judged
      at a take's audible end, and belongs to an engine Change of its own.

## 7. The speaking rate

- [x] 7.1 Move the pin to filmkit `v0.45.0` and what the releases between moved:
      `requires-python = ">=3.14,<3.15"`, the lock made again, `puppeteer-core` 26.0.0 and
      `@puppeteer/browsers` 3.3.1, and ETHOS 0.2.0-beta.14 in place of the old pin before the floor
      moves (design decision 15). Done when the frozen install reports 0.45.0 and the dependency
      check passes.
- [x] 7.2 Declare the line and the references (design decision 15): in `content/film.toml`, the
      flow's `speaking_rate_limit` reads `{ en = 6.90 }`; the English cast's `rate_references` stand
      at 0.92 and 0.85,
      its two "used as recorded" sentences rewritten to name them; 26.12's retake at 0.92 and
      27.1's at 0.85. Done when the film's check passes and no spoken word of either narration text
      changes.
- [x] 7.3 Make and bind the two reference recordings with `filmkit edit --edits`, one tempo a run.
      Done when each file's digest is the cast's and each derivation names Rubber Band 4.0.0, its
      options and the tempo (0.92 `29e0a22c…`, 0.85 `3556f4df…`).
- [x] 7.4 Narrate the English edition under one host ticket; each refused thought is narrated from
      its tempo's reference. Done when the run ends 0 and the judgment records every thought at or
      below 6.90, or names why one cannot be.
- [x] 7.5 Rebuild both editions and run the technical verify under host tickets; check the four
      picture repairs (N24, N25, EN-26, 28.8's flash) on the new media. Done when both builds end 0,
      each edition is at most 1800 seconds, and `verify --technical-only` refuses nothing the
      release writes.
- [x] 7.6 Open round 5 with the round-4 dispositions (`round-4-findings.md`). Done when both
      editions' reviews record every dimension at its floor and no material finding.
- [x] 7.7 The owner's listening of the changed English thoughts, 27.9's full stop and the whole
      edition. Done when his words are recorded and answered.
- [x] 7.8 Release v2.0.0. Done when `filmkit release` writes the record and both forges carry the
      edition.

## Evidence

`build/evidence/adopt-the-december-edition/` holds each heavy run's START/DONE lines
(`START-*.txt`), the command logs (`log-*.txt`), `build-state.txt` (supply, narration, the
light build's nodes, geometry and the picture checks with their findings) and
`check-mise-run.txt` (the repository's own `mise run check`, 06:14).

- 1.1, 1.2: `uv.lock` names filmkit `v0.44.1` and the frozen install reports `0.44.1`;
  `npm ls --all` passes.
- 2.1: `filmkit check` reads the source at `019e53b9…`: 9 documents, 68 section names,
  30 quotations.
- 3.1–3.3: both scripts hold 29 segments in 11 chapters; the declaration holds 13 heard
  records (zh 7, en 6), 2 English rate exceptions and 9 wrapping exceptions.
- 3.5: Python suite 14 passed; the narration golden receipts reproduce both takes.
- 5.1: narration reused all 58 segments' takes (none generated); assemblies 1696 s (zh)
  and 1603 s (en), both under 1800 s.
- 5.2: `mise run check` passes: 22 picture tests, 7 skipped with a stated reason, and
  14 Python tests.
- 5.3: `picture/film.js` equals `bundle()`; every authored file of the tree is within the 500-line
  ceiling (201 authored files checked, none over); the paint trace of both editions, 177 frames
  each, is equal before and after the split (`paint-trace.txt`, `paint-trace.mjs`).
- 6.1: the picture tests are 22 pass, 7 skipped, 0 fail after the review's answers; the Python
  suite is 14 passed, 2 skipped; `picture/film.js` equals `bundle()` at `bf2baccc…`/454166 bytes;
  the paint trace of both editions is still `ed25df5c…`/`b2f1847b…` (`review-answers.md`).
- 5.4: `filmkit verify --technical-only` (09:02) refuses 12 nodes and reads 8 records stale or
  behind: `stage-picture` and `stage-picture-uncaptioned` (both editions) and `check-picture`
  (both editions) are stale against `picture/film.js`; `check-sound:zh` is stale on its 25.5
  refusal; `geometry-check` and `player-check-cover` are behind both editions; render, validate,
  compare, package and scan have no record. `video:zh`, `video:en` are the only picture nodes
  whose records stand.
- 7.8: `content/release.json` names 2.0.0 with 21 sources and 21 assets; the `v2.0.0` pages of both
  forges carry the record and both editions' 1080p captioned films (`release-notes-v2.0.0.md`), and
  the 1.3.1 pages now keep their record only.
