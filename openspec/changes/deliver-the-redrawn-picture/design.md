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
  on the candidate branch; it has since landed `rebind-ethos-0-3-0-beta-3`, and this lane refreshes
  its base before its next commit.
- The geometry-check on the rebuilt stage reports 13 `faint_during_speech` spots (during speech the
  brightest scene mark stays below 90 levels for at least 0.5 s): zh nine scenes (03, 05, 07, 09,
  14, 17, 26, 27, 28; scene 05 twice), en four (02, 05, 14, 17). Each is a sentence shot that cuts
  on the sentence's first word while its first bright mark arrives 0.7–1.44 s later, on the word
  that names it, leaving only the dim ground (level 58). The owner approved fixing these shots on
  2026-12-28 14:31.

## Goals / Non-Goals

**Goals:** both editions rebuilt with the redrawn picture on filmkit 0.53.0, reviewed, delivered and
released as `v2.2.0`.

**Non-Goals:** any change to the script, voice, declared chapters or the picture's marks, names and
layout; adopting another engine release; the ETHOS pin; the narration text, cast and timing.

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
7. **Fix the faint shots in the picture sources' shot timing (owner approved 2026-12-28 14:31).**
   Each affected shot cuts on the word that names its first bright mark, or its mark arrives on
   that word, instead of cutting on the sentence's first word before any bright mark arrives. The
   marks, names and layout stay as the redraw drew them. In scene 26 the cut moves to the reach
   arcs' fade-in (`reach` less 0.65 s zh, 0.38 s en) and the widest arc is keyed on that cut so its
   tip draws at 820 px/s (zh) and 869 px/s (en), under the 900 px/s line at which a mark races,
   and the arcs are named within 0.6 s of becoming firm. Verified by the geometry-check (0
   findings in both editions) and by check-picture (0 gated findings).
8. **Spoken lists keep every named item (owner approved 2026-12-28, "修列表并重跑").** Round 0's
   reviewers found the redrawn sentence-shot grammar replaced list items: each name left on the
   next word, so a spoken list was never whole (zh 39 material findings F01–F39, en EN-01 and
   EN-02). `content/review/prompt.md` rejects such a list and the `film-production` requirement
   "Every text at rest stays legible" holds the items already named. The picture sources now keep
   every item of a spoken list at full contrast from the word that names it until the list's stage
   cut, when the list leaves whole; the item being spoken is set apart by its own colour, not by
   dimming the others; a list longer than a frame's names hold is cut at a thought boundary into
   stages that each leave whole; each list's names declare `set`, so filmkit's list gate measures
   them. No script, voice, mark or name changes.
9. **Round 1's two remaining blockers: the en wording of 02.9.1 and 17.7.1, and the chapter-card hold
   (owner approved 2026-12-29, "1").** Round 1 qualified neither edition: en failed 雅 with two minor
   wording findings (EN-03: "are used from" is not a collocation; EN-04: the gapped "should be") and
   zh scored 达 92 from M01, chapter cards standing at full contrast only 0.33–0.37 s on eight of ten
   chapter starts. (a) `content/en/film-script.json` is edited through `filmkit edit`: sentence 02.9.1
   becomes "Use the guidelines, starting from the work question at hand; open the topic the next
   decision needs first." with the anchors `use`, `question`, `next-page` restated and the caption
   lines re-broken, and 17.7.1 becomes "…the recommendation should be stated; and…" with the anchor
   `should` restated. The concept words stay. Scene 02's en name reads "Use the guidelines", matching
   the spoken words. The en edition is re-narrated; the zh script and voice are unchanged. (b) The
   chapter-card timing is hard-coded in the filmkit library and the film declares no knob for it, so
   the fix is an engine release from the filmkit session that holds each card across the chapter
   boundary pause at full opacity for at least 1.0 s and lets the first shot arrive as the card
   leaves; the pin here moves to that release and both editions rebuild. Review round 2 judges both
   editions against the rebuilt media. filmkit replied on 2026-12-29 that it keeps one release line
   from dev/main (no 0.53 patch line), so the fix lands in the next 0.55.x release (0.55.2 expected)
   with 0.55.0's picture breaking change adopted in the same move; a full 1.0 s hold cannot come
   from tuning constants alone inside the 2.005 s (zh) and 1.8 s (en) chapter pauses, so the engine
   makes the hold an explicit quantity and the editions may also lengthen
   `voice_performance.designed_pauses.chapter` (about 2.5 s; the films are 1743.0 s and 1642.0 s
   against the 1800 s cap, so both fit). The pin stays at 0.53.0 until filmkit names the version
   and the declaration values. filmkit's Change `hold-the-chapter-card-readable` (commit 80d11b91)
   adds a film declaration `[picture] chapter_hold` (seconds, default 1.0, range 0.2–5), starts
   the first shot 0.1 s after the card begins to leave, and asks `filmkit check` to refuse a
   film whose designed chapter pause is shorter than `chapter_hold + 1.35 s`; the release is
   expected to be 0.56.0. Both scripts' `voice_performance.designed_pauses.chapter` must then be
   at least 2.35 s (zh 2.0 now, limit 4.5; en 1.8 now, limit 9.0).
   **Adopted 2026-12-29.** filmkit released 0.56.0 carrying `hold-the-chapter-card-readable`; this
   lane moved its pin (commit `394616b`: `pyproject.toml`, `uv.lock`, `NOTICE`,
   `package-lock.json` and `.config/mise/*`) and adopted 0.55.0's picture breaking change in the
   same move: each edition's words and caption size now stand in `content/<code>/picture.json`,
   `picture/film/wording.js` reads them, and 72 picture modules were rewritten mechanically
   (commit `e31c172`; no drawn text changed). Both scripts' designed chapter pause is 2.4 s,
   `[picture] chapter_hold` is 1.0 s, `filmkit check`'s chapter-pause gate passes, and the cards
   stand at full opacity for 1.03–1.10 s on the round-2 media. The retimed assembly required two
   picture fixes: zh scene 07's high-risk pair cuts on its own word again (commit `61c701f`,
   closing a faint mark at 353.73 s) and the release line keeps a legible name within the seat
   check's reach (commit `13ad16e`, closing a line that waited 0.97 s for its name at 839.97 s in
   the en edition). All gates re-ran on the new pin: the light chain, check-picture for both
   editions (tickets `01798538808164904000`, `01798539045173543000`,
   `01798540800589603000`, `01798542735254897000`), geometry-check with no finding, and
   `filmkit verify` (17,868 hashed, 0 refusals). Review round 2 then qualified both editions: zh
   96.0 and en 98.0, every dimension at 96 or more, each of 信, 达 and 雅 passing, and no material
   or minor finding. The full proof's `native-static` gate then reported three `no-unused-vars`
   left by the words migration; commit `c38a2d2` removed them (the unused `L` import in scene 07,
   the unused `grid` helper in scene 09, `LIST_PITCH` in scene 13) with no drawn mark changed.
   The rebuild after that fix (tickets `01798550437173685000`, `01798552956245888000`,
   `01798555021541063000`) produced films byte-identical to the round-2 media, so `filmkit
review record` re-recorded round 2 against the rebuilt stages and the current composition
   (zh 96.0, en 98.0) and `filmkit verify` and `verify --release` accept it. The release record
   had held no picture floor since 2.0.0; commit `19254df` restored the 45.0 dB floor for each of
   the eight films that the v1.0.0 calibration set and README states, and `filmkit verify
--release` passed with 17,868 hashed and 0 refusals.

## Risks / Trade-offs

- Rendering four films is the long pole; the host queue may delay tickets.
- A review that does not qualify holds the release; the film stays at `v2.1.0` published.
- The sibling rebind lane changes `.config/mise/config.toml`, `CHANGELOG.md` and the lockfiles on
  the candidate; this lane touches only its own files and refreshes its base before landing.
