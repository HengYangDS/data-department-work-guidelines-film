# Tasks: deliver the redrawn picture

## 1. Build on filmkit 0.56.0

- [x] 1.1 `content/source-manifest.json` names commit `0e8b96e30bff7219e57fc9e31cbaf677d24c8508`
      (the rewritten-history counterpart of `019e53b92b…`) with the nine member digests unchanged;
      `filmkit supply` installs the pinned source, browser build and the speech models below the
      lane's `build/runtime/tool-cache/` (host ticket). Done when every part checks against its
      pinned SHA-256 and the nine supplied documents hash to the manifest's digests. (2026-12-28:
      `supply` browser/dictionary/tokenizer/fonts/models passed on ticket 95213; `supply source`
      placed `0e8b96e3…` on ticket 44942; `filmkit build check` passed with no source finding.)
- [x] 1.2 The lane's `build/evidence/editions` is seeded from the canonical checkout's landed
      takes. Done when both editions' recordings are present and identical to the canonical copy.
      (2026-12-27: seeded before this session took over, 3.7G.)
- [x] 1.3 `filmkit narrate --edition all` restates both editions from the landed takes (host
      ticket). Done when the run reports `takes_generated` 0 and every thought settled on its
      landed take. (2026-12-28: ticket 70181 exit 0; zh and en `takes_generated` 0, every thought
      settled on the first take.)
- [x] 1.4 Light stages run fresh: `compose-picture`, `check`, `select`, `assemble`, `check-sound`,
      `stage-picture`, `stage-picture-uncaptioned`, `prove-captions`, `entry`, `player-check-cover`,
      both editions. Done when each ends 0. (2026-12-28: on commit `68dc817` after refreshing the
      base to `303303d`; `filmkit plan` reports every light node fresh; the stages last re-ran on
      the scene-26 arc fix.)
- [x] 1.5 Heavy stages run fresh under host tickets: `narrate`, `geometry-check`, `check-picture`,
      `render-picture` (captioned and uncaptioned, both editions), `validate-picture`,
      `validate-picture-uncaptioned`, `qualify-renderer`, `compare-pictures`, `package-film`,
      `scan-film`. Done when `filmkit verify` reports every node fresh and passed and every byte
      accounted for. (2026-12-28 on commit `77c9d1c`: narrate ticket 70181; geometry-check 1725;
      check-picture 4971; render-picture 15526; render-picture-uncaptioned 30598; qualify-renderer
      40798; compare-pictures 46197; package-film 47417; scan-film 51555; validate-picture and its
      uncaptioned pair ran light and passed; `filmkit verify` pass, 17,718 hashed, 0 refusals;
      `filmkit plan` reports no node not fresh.) (2026-12-29 on the filmkit 0.56.0 pin, commit
      `13ad16e`: check-picture tickets `01798538808164904000` (both editions pass),
      render-picture `01798539045173543000`, render-picture-uncaptioned `01798540800589603000`,
      qualify-renderer and package-film and scan-film `01798542735254897000` (all exit 0);
      validate-picture, validate-picture-uncaptioned and compare-pictures ran light and passed;
      `filmkit verify` pass, 17,868 hashed, 0 refusals.)
- [x] 1.6 The 13 `faint_during_speech` spots the geometry-check reported are fixed in the picture
      sources' shot timing only (owner approved 2026-12-28 14:31; design Decision 7). Done when
      geometry-check reports 0 findings in both editions and check-picture passes. (2026-12-28:
      eleven scene files in commit `68dc817`; geometry-check ticket 1725 exit 0, zh 52290 frames,
      en 49260 frames, 0 findings; check-picture ticket 4971 exit 0, zh 52291 frames pass, en 49261
      frames pass.)
- [x] 1.7 The spoken lists the round 0 review found replaced are fixed in both editions' picture
      sources (owner approved 2026-12-28; design Decision 8): each named item stays at full
      contrast until its list's stage cut, the list leaves whole, and each list declares `set`.
      Done when the light checks pass, geometry-check reports 0 findings, check-picture passes
      with `lists_leaving_early` and `lists_leaving_dimmed` empty, and the heavy stages are fresh
      again. (2026-12-28/29: commits `ad948b1`, `2c8f36d`, `b134de4`, 33 scene files; check-picture
      ticket 43819 exit 0, zh 52291 frames pass, en 49261 frames pass, both list gates empty;
      geometry-check 0 findings; render-picture ticket 35654, render-picture-uncaptioned 76338,
      qualify-renderer 72798, package-film 7286, scan-film 58412 all exit 0; verify pass 17,718
      hashed; plan all fresh. Round 1 en: the same repair on the en paths of 16 more sentence
      lists, commit `ebb6281`, check-picture ticket 27062 exit 0, both list gates empty. Round 1
      recast (design Decision 9): en sentences 02.9.1 and 17.7.1 edited through `filmkit edit`
      (commit `c6c4c6c`), scene 02's en name "Use the guidelines", re-narrated on ticket 19096,
      cast in `4eeef85`, `VERSION` 2.2.0 in `f879418`; check-picture ticket 91641 exit 0, zh 52291
      and en 49261 frames pass; the heavy stages and the chapter-card hold await the filmkit
      release.) (2026-12-29: filmkit 0.56.0 released and adopted in `394616b`; 0.55.0's picture
      breaking change adopted with each edition's words in `content/<code>/picture.json`
      (`e31c172`); both scripts' designed chapter pause 2.4 s and `[picture] chapter_hold` 1.0 s;
      zh scene 07's pair cut on its own word (`61c701f`); the release line's name kept in the seat
      check's reach (`13ad16e`); light chain fresh, check-picture both editions pass, geometry-check
      0 findings, cards measured at full opacity for 1.03–1.10 s on the new trace.) (2026-12-29
      after the dead-code fix `c38a2d2`: check-picture and render-picture ticket
      `01798550437173685000`; render-picture-uncaptioned ticket `01798552956245888000`;
      qualify-renderer, package-film and scan-film ticket `01798555021541063000`; validate-picture,
      validate-picture-uncaptioned and compare-pictures ran light and passed; `filmkit verify`
      pass, 17,868 hashed, 0 refusals; `filmkit plan` reports no node not fresh.)

## 2. Review

- [x] 2.1 `filmkit review prepare` writes a round for the rebuilt media; reviewers on Opus score
      both editions against the declared dimensions and levels; `filmkit review record` qualifies.
      Done when every dimension is at least 95, the mean at least 95, every level passes and no
      material finding remains. (2026-12-29: round 2 prepared with the repairs and a disposition
      for each of round 1's 46 findings; two Opus 5.6 reviewers judged the round-2 media
      independently; zh scored 96.0 and en 98.0, every dimension at 96 or more, all of 信, 达, 雅
      passing, no material or minor finding (14 zh and 10 en notes); `filmkit review record`
      qualified on the dry run and the record, exit 0. After the dead-code fix `c38a2d2` the
      rebuilt films were byte-identical to the round-2 media; `filmkit review record` was run
      again on the round-2 directory and binds the rebuilt stages and composition `22dcb588…`
      with the same scores, zh 96.0 and en 98.0.)

## 3. Delivery and release record

- [x] 3.1 `VERSION` holds 2.2.0; `CHANGELOG.md` carries the redraw entry under `[Unreleased]`
      with the review figures as fields, and `filmkit release` fills its dated heading above an
      empty `[Unreleased]` heading; `README.md` names `v2.2.0` as the current edition and quotes
      the recorded review scores; the Markdown check passes. (2026-12-29: release wrote
      `## [2.2.0] - 2026-12-29` with 96.0, 98.0, lowest dimension 96, 14 Chinese and 10 English
      notes, `[Unreleased]` empty; README names `v2.2.0` as the current edition and quotes 96.0
      and 98.0; `npm run format:markdown:check` passed.)
- [x] 3.2 `filmkit deliver` fills `~/Movies/ddwg-introduction-film` and reads every file back;
      `filmkit release` writes `content/release.json` and stages the assets under
      `build/artifacts/release/`. Done when both end 0, the staged assets' `SHA256SUMS` reads back,
      and `content/release.json` lists the current picture sources. (2026-12-29: deliver ok,
      pass, 25 members, all match, the replaced folder kept under
      `build/artifacts/delivery/predecessors/`; release ok, version 2.2.0 replacing 2.1.0,
      `content/release.json` written from the delivered build; `shasum -a 256 -c SHA256SUMS`
      reads OK on every staged asset.) (2026-12-29 after the dead-code fix `c38a2d2`: `filmkit deliver` ok, 25
      members all match; `filmkit release --replace` restaged 21 assets and restored the 45.0 dB
      floor of each film, `shasum -a 256 -c SHA256SUMS` OK; `filmkit verify --release` pass,
      17,868 hashed, 0 refusals.)

## Workflow follow-up

- Run `mise run check` and a full proof under host tickets at the archived head; done when both
  end 0 and their records stay under `build/evidence/deliver-the-redrawn-picture/`.
- Land and close out this Change; `ethos land --release` cuts the signed tag `v2.2.0`;
  `ethos publish` sends `dev`, `main` and the tag to GitHub; `filmkit publish v2.2.0` creates
  the release page and its assets; done when each is read back and the hosted runs pass.
