## Why

`adopt-the-december-edition` rebuilt both editions, and each edition's own picture check refuses: `check-picture`
reads 12 gated findings in Chinese over 50,881 frames and 5 in English over 48,091 (`picture-gates.json` under
`build/evidence/editions/{zh,en}/check-picture/`). The edition's review — task 6.2 of that Change — opens only after
this check passes, and the landing Change left that work to this one by name.

Read against the assembled timelines (`build/artifacts/film/{zh,en}/assemble/*/timeline.json`), the seventeen are
three causes. Counted once each — twelve Chinese findings and five English, `frame thin_runs` counting once though
it names two runs: **eight measure 28.4's opening** (seven Chinese, `thin_runs` among them for its 28 entry, and
one English), **eight are still runs in four other passages** (four Chinese and four English, in 05.1, 26.2,
27.13-27.14 and 28.8), and **one is `frame sparse_runs` at 13.7**.

- **The eight elsewhere are still runs whose span lies inside speech that carries no anchor.** A stage can only cut
  on a word the script marks, so a passage with no mark leaves the picture standing while its narration runs on:
  3.77 s at 224.10 s and 25.6 s at 1368.93 s in Chinese, 4.07 s at 212.80 s and 23.17 s at 1301.27 s in English.
- **28.4's opening is empty.** The seven Chinese findings there are `frame off_centre_builds` and `off_centre_held`
  at 1607.90-1616.67 (−134.3 px), `frame thin_lit` and `frame thin_runs` at 5.1 %, `mass off_centre_mass` at
  1607.90-1616.75 (−148.9 px), `sync` 「本人」 legible at 1607.93 s against words at 1610.73 s, and a 7.87 s still; the
  English edition's 8.6 s still at 1517.37 s is the eighth. The stage cuts in on 「决策」 at 1607.69, 8.5 s before its
  own anchor 「只有本人」 at 1616.17, and during that interval the thought's own words — 「要当面告诉本人这个等级和所依据
  的记录，并与本人一起梳理下一步」 — are drawn by nothing. The stage therefore opens empty, holds one name 2.8 s
  ahead of it, covers 5.1 % and leans 134 px left.
- **Two stage openings stand at 0.0 %**: `frame sparse_runs` at 686.43-687.93 in 13.7, and the 11.7 entry of
  `frame thin_runs` at 581.57-583.57 (that finding's other entry, 28's, is the interval above), each the first state
  after a cut.

The owner approved the narration's words on 2026-12-06 11:15 (D-119). None of this work needs a word changed: an
anchor is a mark on words that are already recorded, and the engine fills a segment's spoken text from its marks
without them (`filmkit.narration.anchors.filled`), so each thought's text and its take's digest stay as they are.

## What Changes

- Each edition's script gains the anchors the picture needs in the passages above, its already-marked thoughts
  unchanged in their plain words and its `text` byte-identical, so both editions keep every recorded take and their
  assembled runtimes (1696 s, 1603 s).
- The stages those anchors name draw what the words say, in segments 05, 11, 13, 26, 27 and 28 of both editions:
  a moving picture through every 2.5 s of speech, no opening state under the cover floor, and 28.4 composed whole.
- 28.4's opening is answered as one piece — its cut, its balance, its cover and the name 「本人」 — because the four
  findings come from one empty interval and a fix to any one of them alone leaves the other three.
- Both editions' pictures, previews and picture checks are rebuilt and the two checks must pass with no gated
  finding and no stale exception.

Out of scope: the narration's words (approved, and unchanged here); the join that cuts thought 25.5's decaying tail
(an engine Change at filmkit); the release, the covers and the essentials repository's retirement (they follow the
edition's review).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The composition requirement of `film-production` already states what this Change makes true — no 3.5 s of
speech holds the picture still, no thought's legible marks span under 5 % of the picture 2 s into it, no mark rests
below legible ink for more than 0.7 s, and a label becomes legible within the sync window around its clause. This
Change repairs the edition against that contract; it changes no contract, and `skip_specs` records that.

## Impact

- Content: `content/zh/film-script.json` and `content/en/film-script.json` gain anchors inside recorded thoughts;
  no other field changes and no other file under `content/` changes.
- Picture: `picture/film/scenes/{f05,f11,f13,f26,f27,f28}/`, `picture/film.js`, the runtime work the picture checks
  read, both editions' previews, and `build/evidence/make-the-december-picture-whole/`.
- Nothing in `pyproject.toml`, `uv.lock`, `package.json`, the source manifest, the declaration `content/film.toml`
  or the delivery changes; no recording, alignment, transcript or soundtrack changes.
