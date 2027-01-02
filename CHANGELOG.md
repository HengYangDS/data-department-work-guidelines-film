# Changelog

All notable changes to the DDWG introduction films and their build are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Lock ETHOS `0.3.0-beta.4` instead of `0.3.0-beta.3` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).

## [2.2.0] - 2026-12-29

### Changed

- **The redrawn picture is delivered as v2.2.0** (OpenSpec Change
  `deliver-the-redrawn-picture`). Both editions are rebuilt on the picture redrawn shot by shot in
  `dev` (`redraw-the-picture-shot-by-shot`), restated from the landed takes with no new synthesis
  and rendered again, and `filmkit verify` passes every node. The independent review round 2 scored
  the Chinese edition 96.0 and the English edition 98.0, with every one of the
  twelve dimensions at 96 or more in both editions, each of 信, 达 and 雅
  passing, and no material or minor finding. Its 14 Chinese notes and 10 English notes are listed in the
  published review records. The review scores the audio from automated evidence; human listening
  is a separate acceptance.
- **Chapter cards hold across the chapter pause** (OpenSpec Change
  `deliver-the-redrawn-picture`). filmkit 0.56.0 adds `[picture] chapter_hold`, declared 1.0 s;
  the designed chapter pause is 2.4 s in both editions (raised from 1.8 s en and 2.0 s zh), each
  card stands at full opacity for 1.03–1.10 s on the media, and the first shot starts 0.1 s after
  the card starts leaving.
- **The picture sources read each edition's words from its own declaration** (OpenSpec Change
  `deliver-the-redrawn-picture`). `content/<code>/picture.json` holds each edition's picture words
  and caption size and `picture/film/wording.js` reads them; the drawn text is unchanged.
- **The engine pin moves to filmkit 0.56.0** (OpenSpec Change
  `deliver-the-redrawn-picture`). The ten runtime packages move to the versions 0.56.0 was
  released on (transformers 5.27.1, mlx and mlx-metal 0.33.0, huggingface-hub 2.8.0, typer 0.29.5
  and their companions in `pyproject.toml`), `puppeteer-core` moves to 26.3.0 with
  `@puppeteer/browsers` 3.3.3, and Vale to 3.33.1, the version the engine's register states;
  `NOTICE` and `uv.lock` follow.
- **The guidelines source pin moves to the rewritten history** (OpenSpec Change
  `deliver-the-redrawn-picture`). `content/source-manifest.json` names commit
  `0e8b96e3…` instead of `019e53b92b…`; the nine documents the films explain are byte-identical
  and their SHA-256 digests are unchanged.
- Lock ETHOS `0.3.0-beta.3` instead of `0.3.0-beta.2` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).
- Lock ETHOS `0.3.0-beta.2` instead of `0.3.0-beta.1` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).
- **The ETHOS pin is 0.3.0-beta.1** (OpenSpec Change `rebind-ethos-0-3-0-beta-1`). The toolchain moves to node 26.15.1, uv 0.14.0 and Vale 3.33.1, `uv.lock` and `package-lock.json` (including `puppeteer-core` 26.3.0) move to the latest stable releases, and `openspec/config.yaml` carries the new shared design rule on derived measures.
- **The filmkit 0.53.0 runtime and register are held** (OpenSpec Change `hold-filmkit-0-53-0-runtime`). Vale stays at 3.31.0, `puppeteer-core` 26.0.0 with `@puppeteer/browsers` 3.3.1, and the ten Python runtime packages stay at the versions filmkit 0.53.0 was released on, as `filmkit build check` requires; `NOTICE` states Prettier 3.10.3.

## [2.1.0] - 2026-12-27

### Changed

- **The edition is rebuilt and delivered on filmkit 0.53.0** (OpenSpec Change
  `deliver-the-declared-edition`). Both editions are narrated again from the landed takes with no
  new synthesis, assembled, composed, rendered and packaged; `filmkit verify` passes every node.
  Review round 1 scored the Chinese edition 96.2 and the English edition 98.7,
  with every one of the twelve dimensions at 95 or more, each of 信, 达 and 雅
  passing and no material or minor finding. Its 21 Chinese notes and 4 English notes are listed in the
  published review records, `ddwg-zh-production-review.md` and `ddwg-en-production-review.md`.
  The review is a model's judgment of the media and their measurements; human listening is a
  separate acceptance.
- **The film runs on filmkit 0.53.0 and its declared chapter places with the constraint solver**
  (OpenSpec Change `adopt-filmkit-0-53-0`). `NOTICE` names filmkit 0.53.0 and `@lume/kiwi` 0.4.4,
  the placer the declared scenes of `declare-the-boundaries-chapter` place with. The engine's
  `check` node reports no finding, the build stages (`compose-picture`, `check`, `narrate`,
  `assemble`, the picture stages and the picture gates) are recorded again on 0.53.0, and the
  narration restates both editions from the landed takes with no new synthesis. `check-picture:zh`
  and `check-picture:en` pass with `FILMKIT_PLACER=kiwi` (52,291 and 49,261 frames, 0 gated).
- **The ETHOS pin is 0.2.0** (OpenSpec Change `ethos-0-2-0`). `.config/mise/config.toml`
  and `.config/mise/mise.lock` select the release through its GitHub pin with attestation provenance.
- **The film runs on filmkit 0.49.1, and its picture modules import the engine's drawing library**
  (OpenSpec Change `adopt-filmkit-0-49-0`). The film's picture modules whose functions the engine
  library holds import them as `filmkit/<path>`; `picture/film/palette.js` declares the values the
  library reads: `FRAME_WIDTH`, `FACES`, `CAMERA` (every scene still), `HEAD_INK` and
  `MEASURING_FONT`. The bundle `picture/film.js`, `picture/bundle.mjs` and the `compose` script
  leave, `[release] sources` and the format and ESLint policies list the tracked modules by path,
  and the picture tests open the composition through the engine's test entry
  (`picture/testing.mjs`). `content/film.toml` declares `[[chapters]]` with each segment's source
  sections and concepts from the Chinese script, moves the clarity floors and the English speaking
  rate into `[editions.*]`, and drops `[picture] capture` and `[narration.flow]`; each script records
  its release date and its segments hold only their own keys. `puppeteer-core` 26.0.0,
  `@puppeteer/browsers` 3.3.1 and Prettier 3.10.2 come with the engine. `.config/mise/config.toml`
  and `mise.lock` pin Vale 3.31.0 (`mise use github:vale-cli/vale@3.31.0`), the version the
  engine's record states and its register check runs; the film pinned no Vale before. On the
  engine's headless runtime, the engine measured 13,538 sampled frames of both editions (every
  0.5 s and 0.5 s + 0.25 s) against the composition before this Change and found none different,
  this lane's previews of the opening stretch (zh 0–49 s, en 0–44 s) draw the same bytes as at the
  base, and `filmkit build compare-pictures` passes both editions with no finding. The pin is v0.49.1, the first release that carries the
  engine fix `resolve-the-staged-member-source`: a built edition's `filmkit build check-picture`
  reads the composed script where the place rule resolves it, where v0.49.0 refused it with
  "Staged member differs from its record or source: film.js".
- **ETHOS is selected through its GitHub pin** (OpenSpec Change `pin-ethos-through-github`). The
  `http:ethos` table copied from the release packet leaves `.config/mise/config.toml`, and
  `"github:HengYangDS/ethos" = "0.2.0-beta.15"` with `locked_verify_provenance = true` takes its
  place. The version does not move; `mise lock` wrote each platform's entry with `provenance =
"github-attestations"` and the digests the table held, and a forced install with no token
  verified the release's GitHub artifact attestation. Adoption no longer reads the selection as a
  conflict. No film, script, picture or gate changes.
- The repository runs ETHOS 0.2.0-beta.15 instead of 0.2.0-beta.14, pinned by the release's Linux
  and macOS rows. From this release on, `ethos land --release` takes no `--tag` and derives the tag
  name from `VERSION`, so the next release runs it without one. `uv.lock` again excludes Windows,
  as the owner's removal of Windows on 25 November 2026 holds: the December edition dropped the
  `environments` key that had carried it. The CI projection moved no pin (OpenSpec Change
  `rebind-ethos-beta-15`).
- Node moves to 26.15.0 and uv to 0.13.15 in `.config/mise/config.toml`, and the hosted job installs Mise
  2026.12.7, each the latest stable release past the 24-hour hold read on 14 December 2026 (owner-words
  D-183). Three rows are held, with their causes in the Change `move-supply-to-latest-stable`:
  `jdx/mise-action` v5.6.0 moves only through an ETHOS release, `@puppeteer/browsers` 3.3.2 and
  `puppeteer-core` 26.1.0 wait for a filmkit release that pins them, and Python stays on the line
  `pyproject.toml` declares.

### Removed

- **GitLab is no longer a forge of the film** (OpenSpec Change `keep-github-alone`). By the
  repository owner's decisions of 16 and 19 December 2026, `.ethos/release.toml` declares GitHub as
  the one publication peer, the CI declaration projects GitHub's job alone, and `.gitlab-ci.yml`
  and the GitLab runner's prerequisites are gone. GitHub's CI file does not change, and no film,
  script, picture or gate changes.

### Fixed

- `film-checks` refuses no lane of a next edition for its own record: the film's release test no longer compares
  the film-bound sources with the published `content/release.json`, which binds the published edition's bytes, and
  keeps the relation the engine cannot check for the film, the format policy's carriers equal to the declaration's
  `[release] sources`. `filmkit verify --release`, through the gate `film-reproduction`, refuses a source that
  differs from the record before comparing any layer, and `film-reproduction`'s requirement says so (OpenSpec
  Change `design-scene-01-on-its-own-marks`, Decision 11; the ETHOS film's decision 17 of its December edition).
  The record, the declaration and the format policy are unchanged.
- The repository's tasks run the Python 3.14 that `requires-python` declares, where they asked for
  3.12.16 and `mise run check` stopped at `uv sync` with "The requested interpreter resolved to
  Python 3.12.16, which is incompatible with the project's Python requirement". The flag leaves
  every command, the pin moves to 3.14.11, and the README and CONTRIBUTING commands drop it.
- The declared chapter's weights table aligns its rows on one left edge, as `v2.0.0` had them:
  its force marks share one 10 px cell and the table starts at the frame's left margin, where
  review round 0 found each row centred as a whole and the name and note columns stepping by up
  to 273 px between rows.

## [2.0.0] - 2026-12-11

### Added

- The English edition is held to 6.90 syllables a second (owner-words D-160). A thought above
  the line is narrated again from a slower copy of the cast's own reference, made once by Rubber
  Band at 0.92 or 0.85 and bound by its digest (D-159, D-161); 26.12, on the line, is narrated
  again from 0.92 on his 「都重录」; 12.2 is narrated again from seed 91798 at the same 0.92
  tempo after he heard its latter half as 「有点破音」 (D-163, D-164), its text and spoken
  summary unchanged. The Chinese edition declares no line.
- The repository runs Python 3.14 instead of 3.12 and declares `puppeteer-core` 26.0.0 and
  `@puppeteer/browsers` 3.3.1, as filmkit 0.45.0 asks.
- The repository builds the December edition: the introduction film and the essentials film fused
  into one case — a backtest that looks strong — across 29 segments in 11 chapters, at the
  guidelines' `v10.3.0` with its growth page. It runs on filmkit 0.45.0 instead of 0.22.3.

### Changed

- Each edition's content stands in `content/<code>/`: its script, cast, pronunciation and readings.
  The declaration states the author and the credits' length once, the scripts state no author,
  language, duration or frame rate, and the engine derives them. The narration copies leave the
  tree, as the release refuses them.
- Each edition lasts as long as its narration, rounded up to a whole second and at most 1800
  seconds, where it was exactly 1500: the two copies' previews measure 710 and 991 seconds in
  Chinese and 676 and 932 in English, and one credits block leaves about 1698 and 1605.
- The review's text quotes the shared definition of 信、达、雅 instead of paraphrasing it, and asks
  for the edition's own runtime instead of a whole multiple of five minutes.
- The repository runs ETHOS 0.2.0-beta.14 instead of 0.2.0-beta.10, the hosted GitHub job installs
  Mise 2026.11.14 instead of 2026.11.8, and the hosted jobs keep their CI artifacts for 14 days.
- Mise, npm and uv take a release only once it is a day old: Mise's `minimum_release_age` is 24
  hours, npm reads `min-release-age=1` from the repository's own `.config/npm/npmrc`, and uv's
  `exclude-newer` is 24 hours. No locked version changes. The films of 1.3.1 are unchanged.
- The GitLab jobs select their runners by `macos-latest` with `review` or `protected`, the one label
  the owner chose for both forges on 25 November 2026, where they selected `ci-macos-arm64-review`
  and `ci-macos-arm64-shell`. The CI files stay generated from `.config/ci/`, and GitHub's comes out
  unchanged.
- The supply moves to the latest stable releases that are a day old, as the owner directed on 29
  November 2026 for every repository that ETHOS governs: uv 0.13.10 instead of 0.13.7,
  fontTools 4.69.1 instead of 4.68.0, puppeteer-core 25.19.0 instead of
  25.17.0 and @puppeteer/browsers 3.3.0 instead of 3.2.7. The uv and npm locks take the newest
  releases their declarations admit, Transformers 5.24.1 and huggingface-hub 2.5.0 among them.
  filmkit stays at 0.22.3, and with it HyperFrames 0.9.46 and the undici override, and the speech
  engine stays at mlx-audio 0.5.8 and MLX 0.32.3. No film is rebuilt; the films of 1.3.1 are
  unchanged. The December edition below moves filmkit, the picture packages and the speech
  engine past that supply.
- The supply moves again to the latest stable releases that are a day old, on the owner's direction
  of 8 December 2026 for every repository that ETHOS governs: Node 26.14.0 instead of 26.13.1, uv
  0.13.13 instead of 0.13.10, the hosted GitHub job's Mise 2026.12.5 instead of 2026.11.14, and
  Prettier 3.10.2, @puppeteer/browsers 3.3.1 and HyperFrames 0.10.22. The December edition
  keeps `@puppeteer/browsers` at 3.3.0 and `puppeteer-core` at 25.19.0, the pair filmkit 0.44.1's
  own release states; the film's check refuses any other. The uv and npm locks take the newest releases their declarations admit,
  Transformers 5.27.0 and httpx2 2.18.1 among them, and the uv lock gains kernels and tomlkit with
  Transformers. Python stays at 3.12.16, since `pyproject.toml` declares `>=3.12,<3.15`; filmkit
  stays at the version the December edition pins, with the speech engine at mlx-audio 0.5.8 and MLX
  0.32.3, and the undici override at 7.30.2 because 8 is a new major. No film is rebuilt; the films
  of 1.3.1 are unchanged.
- coverage moves to 7.18.0, the pin that supply moved it to on 8 December; the December lock is
  regenerated under the merged declarations, so it takes that release.

### Removed

- The film's `mise run film:*` tasks: every one of them calls a verb or a module that filmkit
  0.44.1 no longer has, so each would refuse where it stood. `AGENTS.md` and `README.md` name
  the engine's own steps in their place — `filmkit supply`, `filmkit check`, `filmkit narrate
--edition all`, `filmkit build all` and `filmkit verify --technical-only`. The configuration
  keeps the tool versions, the dependency check, the formatting, the linting and the Python
  tests, and its lockfile platforms.
- Windows from the Mise supply: ETHOS's pin loses its `windows-arm64` and `windows-x64` archives,
  and the Mise lock loses the `windows-x64` table of each of its four tools (ETHOS, Node, Python and
  uv). Its Linux tables stay.
- Windows from uv's lock, through `environments = ["sys_platform != 'win32'"]` under
  `[tool.uv]`: its 139 Windows wheels, its three markers for Windows and colorama, which only
  Windows needs; and the commented example of the OpenSpec configuration that named Windows.

## [1.3.1] - 2026-11-16

### Added

- `film:sound` ends each edition with the engine's sound gate, which refuses a soundtrack with a segment under its clarity floor or a thought or heard phrase that stops instead of dying away. `film:picture` refuses neighbouring names on one row that stand closer than one and a half times their size, and the film declares 450 px/s as its pace limit, so the picture gate refuses a mark that moves faster.

### Changed

- The text says what round 40's notes found missing or hard on first hearing, each sentence read against its source lines and rechecked independently before it was narrated. The English 14.2 has its verbs and all six conditions of the source, in three sentences ("Before handing a result over, its owner states the criteria tested. …"), and the Chinese 14.2 says them as three things (「交出结果之前，讲清三件事：…」). 17.3 says that a passing test "does not prove that the work was reviewed, is correct overall, or was accepted" (「不等于已评审、整体正确或已验收」), and 21.2 asks whether "the current inputs" are true and complete (「当前的输入」). The English 11.10 is two sentences, and 07.6.2 names "an appeal to common sense, experience or best practice without checking its limits". The Chinese 14.3 says 「关键的管理流程」 for the source's critical management chains, as the owner approved on 14 November 2026. The English 14.3 says "critical management processes" for the same term, and 26.3 says that a trial chooses and verifies how to meet an obligation, "not whether it applies". The Chinese narration has 7,263 Han characters and the English 4,248 words.
- The changed thoughts are narrated again: the Chinese 14.2, 14.3, 17.4 and 21.2 and the English 07.6, 11.10, 14.2, 17.3 and 21.2; 17.4 and 17.3 are narrated on into the next thought, so that their last words die away. The English statement pause averages 0.77 s where it averaged 0.81 s, for the 31 added words; speech is not stretched, and each soundtrack still lasts exactly 1500 seconds.
- Each thought stands within 0.4 dB of its segment's level, where the tolerance was 0.5 dB, and in the English edition each segment within 0.2 dB of its chapter's level. The largest step between adjacent thoughts is 0.81 LU inside a segment in both editions and, across segments, 0.87 LU in Chinese and 0.98 LU in English, where 1.3.0's English held a step of 1.37 LU.
- Every glide and flow of the scenes keeps 450 px/s: the glide peak is 420 px/s, each glide takes the time its distance needs, compound moves become one glide or one ride through their stops, and no mark is carried by a drawing tip. 10.1's price lifts from the table's cell nearest its station, so its English flight covers about 700 px at about 430 px/s where it flew 787 px at about 495.
- No chapter title travels: the chapter card dissolves where it stands and the running head fades in at its own place, where the title flew to the head at about 1,200 px/s; a chapter's first scene begins as the card leaves.
- A stroke that draws on is whole when its thought's voice comes to rest: it sets off as early as it needs within its thought. In 1.3.0 the bracket of 08.2 stood at three fifths of its way through the quiet after its thought and left with its stage.
- Names on a rail's two baselines stand at least 48 px clear of each other where they reach under one another (13.4, 15.2 and 27.1, and the English 01.4 and 14.1); 11.6, 12.3, 17.3, 20.1 and the English 28.2 open nearer the centre; six English names wait for the words that name them; 14.2's English names carry the discrepancy and the limits.
- Thirteen English thoughts take clearer recordings, among them 14.3 and 26.3 on their new words, and a pause after a question mark inside an English thought lasts at least 0.26 s, so that 21.2's questions part evenly. A single thought's clarity is judged against the floor less 1.0 dB, as the owner decided on 16 November 2026, with the floor of 17 dB kept for the soundtrack and for each segment, and the review prompt states it: the English soundtrack reads 17.72 dB, every segment 17.30 dB or more, and 10 thoughts stand between the two lines, the lowest at 16.59 dB.
- 15.1's rail inks in with the action, so the Chinese opening stands in balance; nine finished English stages stand within 30 px of the content centre; neighbouring names on one row stand at least 48 px apart; each reading run of 21.2 ends by its tick or its thought's last word; two labels say the voice's words at their moment (14.4 and 24.3), and 11.10's stage cut falls on its second sentence's first words.
- Three English cues take authored breaks where their sentences allow a slower reading and now read at 24.1 characters per second or less; one cue stays at 25.2. The timeline's caption text is typeset as it is drawn and holds no straight apostrophe.
- The films are built by `filmkit` 0.22.3 instead of 0.21.0 and rendered with HyperFrames 0.9.46 instead of 0.9.9; GSAP moves to 3.15.1, `puppeteer-core` to 25.17.0, `@puppeteer/browsers` to 3.2.7, `undici` to 7.30.2 and Prettier to 3.10.1. Node, Python, uv and Chrome Headless Shell keep their versions.
- The repository runs ETHOS 0.2.0-beta.10 instead of 0.2.0-alpha.29, declares its GitLab and GitHub publication peers by their Git remotes, verifies every change with the portable full proof on Apple-silicon macOS in the hosted jobs of both forges, and installs Mise 2026.11.8 instead of 2026.10.25 in the GitHub job.
- Review round 42 scored the Chinese edition 99.2 and the English edition 97.4, with every one of the twelve dimensions at 96 or more, each of 信, 达 and 雅 passing and no material or minor finding. Its 5 Chinese notes and 10 English notes are listed in the published review records, `ddwg-zh-production-review.md` and `ddwg-en-production-review.md`. Round 41 had reviewed a first build and did not pass it, on a stroke that rested part-drawn through a quiet, on the chapter titles' move and on fifteen English thoughts under the clarity floor; round 42 reviewed the build that repairs the first two and judges a single thought by the owner's line. The review is a model's judgment of the media and their measurements; human listening is a separate acceptance.

### Removed

- The Prettier and Taplo configuration files under `.config/checks/`, which repeated the settings ETHOS ships.

### Fixed

- The listening-plan test derives the plan from the current scripts and no longer pins its SHA-256. The engine's plan records each assembled edition's timeline and soundtrack, so the pinned digest held only in a checkout with a local build and failed in a fresh one, as the hosted runs of dev, `v1.3.0` and main at `6ed89d4` did.
- The English 13.2 says "A convenient schema": recognition wrote "convenience" for the 1.3.0 take. The English 14.4's "person," dies away, where the engine's phrase-end measure found it stopped. The English 08.1 takes a clearer recording, and segment 08 reads 17.62 dB by the engine's measure, where the review of 1.3.0 measured it 0.12 dB above the floor of 17 dB.
- `NOTICE` names Prettier 3.10.1, the version the lock holds.

## [1.3.0] - 2026-11-14

### Added

- Each edition also comes without captions, as a UHD master and a 1080p film, whose picture is staged with no captions, and the player's captions control switches between the films with and without captions, keeping its place. The release publishes all four films of each edition with their SRT and WebVTT captions, transcript, cover and review records, and `SHA256SUMS`: 21 assets, where 1.2.0 published 17.
- Each film names its version in its QuickTime Information key, as 版本号 1.3.0 or Version 1.3.0, and so do the entry page and each player page; the verifier refuses a film or page made under another version.
- The review prompt lists the fourteen patterns the owner rejected in earlier editions, such as a hoarse voice or a mark that pops outside a stage cut. Reviewers check each on the media, and any occurrence is a material finding, which the verifier refuses.

### Changed

- The independent review judges each edition on twelve dimensions, where it judged nine: language quality, voice quality, and visual aesthetics and colour are scored on their own, and voice quality has a clarity floor of 18 dB in Chinese and 17 dB in English. Every dimension and the overall score must still reach 95, and each of the owner's three levels, 信, 达 and 雅 (faithful, conveyed and graceful), must pass. Under these criteria, round 30 scored the 1.2.0 films 94.2 in Chinese and 94.4 in English, with material findings in language quality and in visual aesthetics and colour, so this release repairs both editions.
- The opening no longer lists the parts the film will cover. Independent audits read every thought against the guidelines at `b9da15d`, and the text restores what they and the reviews found missing from a list, condition or scope, such as the seven traps of the guideline on decisions, all named in 07. Where the guidelines mean the department's work system, the Chinese says 工作体系, since a listener hears 系统 as a software or data system, and the English says "work system".
- The narration is trimmed so its pauses can be natural within 1500 seconds: the Chinese falls from 7,671 to 7,247 Han characters and the English from 4,508 to 4,217 words, each edition losing the last thought of 06, 22 and 23, and no English sentence has more than 30 words. Seven Chinese and three English segment titles change.
- The changed thoughts, and some whose takes a review flagged, are narrated again; every other thought keeps its recording, since the voice and the speech engine, mlx-audio 0.5.8 and MLX 0.32.3, are unchanged. Each edition still runs exactly 1500 seconds at −16.5 LUFS.
- A stage cut replaces its content, and a picture that keeps its marks moves them. Stages cut on a thought's first words or on those of a sentence or clause that turns to the next example, list or answer, with four declared exceptions.
- Text blocks break evenly, no line under four fifths of the longest and no last line under three fifths, and a wrapped English label breaks at a phrase; only the English 04.7 is declared against the rule. A mark stands at most 0.6 s before its name, and every thought's picture at rest stands within 40 px of the content centre.
- Each picture is drawn in Chrome's software rasterizer, because the GPU rasterizer drew one-frame faults into Chinese glyphs in renders of this edition. Before packaging, the engine compares each edition's two pictures at every frame and refuses a one-frame fault; it found none in the 90,000 frames of either edition.
- The player saves the transcript, chapter files and captions without leaving the page and opens every film and cover link in a new tab.
- The picture's source is now 123 ES modules under `picture/film/`, which esbuild bundles into `picture/film.js`, the script the engine reads; in earlier releases that script was one file written by hand. Prettier formats the modules, and none exceeds 450 effective lines by ETHOS's count. The bundle was proved to paint every frame of both editions, with captions and without them, as the single file did: on the engine's headless runtime, 368,000 frames, 9,953,021 paints and 151,632,157 canvas calls and property writes were compared, with no difference. The films of this release are rendered from the bundle. Each was compared with the film of the same name that review round 39 had passed, rendered from the single file: each has the same frame count, decoded audio, streams, chapters and tags, with every one of the 720,000 frames compared at or above the 45 dB PSNR floor; the lowest frame measured 48.33 dB.
- Review round 40 scored the Chinese edition 98.8 and the English edition 96.6, with every one of the twelve dimensions at 96 or more, each of 信, 达 and 雅 passing and no material or minor finding. Its 7 Chinese and 17 English notes are listed in the published review records, `ddwg-zh-production-review.md` and `ddwg-en-production-review.md`.
- The films are built by `filmkit` 0.21.0 instead of 0.5.0 and rendered with HyperFrames 0.9.9 instead of 0.9.5; fontTools 4.68.0 and snowballstemmer 3.1.1 join the lock, every other locked package keeps its version, esbuild 0.28.2, which the lock already held for HyperFrames, becomes a development dependency, and Node moves from 26.13.0 to 26.13.1, a security release.

### Removed

- `content/player.html` and `content/en/player.html`: the engine renders each edition's player from the declaration, which holds its summary and colours.

### Fixed

- Round 30 measured dimmed list items, refused names, report-card values and the running head of the 1.2.0 films below 4.5:1 against the ground. Every text and accent mark at rest stands at 4.5:1 or more, and the engine's picture check refuses text at rest below that.
- The English labels of 09.3 and 22 say what they name: "Mean" beside a table of prices read as the statistic, and "You find work" and "Continuing" had lost their clauses. They now read "Its meaning", "Unrecognized work" and "Continuing would harm".
- Flow dots, turning icons and the camera's slow move stopped and started within one frame at every thought, which the owner saw as a stutter; the picture's clock now eases to rest and back over 0.45 s. About ninety moves crossed the frame at up to 2,100 px/s; a glide now eases over at least 0.6 s and a stroke's tip draws at no more than 820 px/s, so the fastest stage moves measure 580 px/s in Chinese and 708 px/s in English.
- The 1080p films no longer ring: VideoToolbox's scaler, which made the 1.2.0 1080p films, rings and lifts a white, so each 1080p film now averages each 2×2 block of its UHD picture.
- Spotlight lists each film's author once and its keywords with no leading space: the 1.2.0 films carried both the QuickTime artist and author keys, which Spotlight listed as two authors, and joined their keywords with a comma and a space, which it kept on each keyword after the first.

## [1.2.0] - 2026-11-04

### Added

- `CONTRIBUTING.md`: how to prepare the tools, change the films in an ETHOS Work Lane, verify a change, rebuild and compare the films, commit, and cut and publish a release.
- `content/concepts.toml`, the films' concept contract. It binds each concept of the guidelines that the films name to its passage at the pinned commit, its essence and one rendering per edition, such as 行动依据 and "authority to act", 事实依据 and "authority about facts", and 决策负责人 and "decision owner". The `filmkit` concept check refuses every rendering the contract avoids, in the narration, the captions and the picture's labels, and the review scores concept fidelity as its own dimension.

### Changed

- Both editions are repaired wherever a rendering narrowed a concept of the guidelines. The Chinese edition no longer asks 谁说了算 for the authority to act or calls the decision owner 有决定权的人, and its collaboration chapter is now 人与人工智能怎样协作 instead of 人与智能体怎样协作; the English edition names the authority to act and the authority about facts where it said "who decides" and "what counts as fact", and its chapter is now "Human–AI collaboration" instead of "Working with Agents". The repair changes 29 Chinese and 14 English thoughts and the Chinese titles of 03, 04, 09 and 14; every other thought keeps its v1.1.0 recording, and each edition still runs exactly 1500 seconds, with its soundtrack at −16.5 LUFS.
- The pronunciation contract declares the reading of 250 Chinese words over all 1,373 of their occurrences, and each occurrence was checked against an approved reference.
- The source manifest pins the guidelines at v8.0.0 (`b9da15d`), whose seven guideline documents are byte-identical to the previous pin `2c59ac0`.
- The picture's labels and cue words follow the repaired terms, and the reviews' findings are fixed: the Chinese order of authority to act ranks the owner's explicit decision, never the owner alone; the English refusals of 17.3 stand on one table that grows about the content centre; and the grid of 06.2 no longer stands high over an empty band, while the inference's premise is shown on its case as it is said.
- The picture's text is aligned and tidy, as the owner required on 2026-11-03, by layout alone; the narration and captions are unchanged. The shared naming code sets rail stations at one pitch whenever their names fit, centres each refusal with its cross and hangs line-final marks; in every scene the names of a row stand on one baseline, cards keep equal padding, labels stand clear of their marks, and a cross after a Chinese closing quotation mark follows the mark's ink. Every settled stage stands within 50 px of the content centre, and every build-up shown for 1.5 s or more within 90 px.
- Every review dimension must score at least 95: the verifier refuses a review whose overall score or any dimension falls below 95.
- The independent review of the films rendered from that composition scored the Chinese edition 96.1 and the English edition 95.9, with every dimension, concept fidelity among them, at 95 or above and no material or minor finding.
- A rebuild on an Apple M5 Max from a clean clone reproduces the accepted editions: every soundtrack, staged picture document, caption, transcript and cover is byte-identical, and each film has the published frame count, decoded audio, streams, chapters and tags, with every frame at or above the 45 dB PSNR floor; the lowest frame measured 51.3 dB.
- The repository is now `data-department-work-guidelines-film`, titled "Data Department Work Guidelines: Film", so that its name corresponds to the guidelines' own repository; the old address redirects.
- The repository runs ETHOS 0.2.0-alpha.29, and its CI workflow uses `jdx/mise-action` 5.2.6.
- The films are built by `filmkit` 0.5.0, which renders with HyperFrames 0.9.5, and the supply moves to its latest stable releases: Node 26.13.0, uv 0.13.7, hatchling 1.33.0, coverage 7.17.0, pytest 9.2.0 and Mise 2026.10.25 in CI, with both locks at the newest releases their declarations admit. The speech engine stays at mlx-audio 0.5.8 and MLX 0.32.3, so every thought the repair leaves unchanged keeps its recording.

## [1.1.0] - 2026-10-31

### Changed

- The films are built by the published `filmkit` 0.1.0 release, which `pyproject.toml` pins by its tag `v0.1.0` and `uv.lock` by its commit, instead of the engine copy in `src/filmkit`. Every other locked package keeps its version. The declaration names the fonts the picture stages and the listening plan's readings, which `content/review/readings.json` holds, and the Mise tasks run the Node tools through `python -m filmkit.tools`.
- A rebuild with filmkit 0.1.0 on an Apple M5 Max reproduces the published `1.0.0` editions: every soundtrack, staged picture document, caption, transcript and cover is byte-identical, and each film has the published frame count, decoded audio and container, with every frame at or above the 45 dB PSNR floor; the lowest frame measured 51.6 dB.
- The portable proof runs the film's Python checks as the `film-checks` gate, because the repository no longer holds production Python for them to test, and measures the composition tests' coverage of `picture/film.js` alone.

### Removed

- `src/filmkit` and the engine's tests, which filmkit carries with its sample film. The film keeps the tests of its own composition, narration receipts, release manifest, declaration and players.

## [1.0.0] - 2026-10-30

### Added

- The Chinese and English introduction films to the Data Department Work Guidelines at commit `2c59ac0`, each exactly 1500 seconds at 60 fps, as accepted on 2026-10-28. The independent review scored each edition 95.9, with every dimension at 95 or above. Each edition is published as a UHD master and a captioned 1080p film, with SRT and WebVTT captions, a transcript, a cover and its review record, and `SHA256SUMS` lists every asset. Each Chinese film carries two one-frame encoding glitches, at 8:55.35 and 10:42.65, that are invisible at normal speed and that a rebuild does not reproduce.
- The `filmkit` engine and the Mise tasks that rebuild both editions from the tracked sources: `film:supply` installs the pinned browser build and speech models, `film:build` narrates, assembles, renders, packages and verifies both editions offline, and `film:compare` compares a rebuild with the published release.
- A rebuild on an Apple M5 Max reproduces the published editions: every soundtrack, caption, transcript, cover and staged picture document is byte-identical, and each film has the published frame count, decoded audio, streams, chapters and tags, with every frame at or above the 45 dB PSNR floor; the lowest frame measured 51.5 dB.
- ETHOS governance, with its portable proof projected into GitHub Actions.
- The MIT License for the code and CC BY 4.0 for the films' content, with the third-party notices and the narrator's provenance in `NOTICE`.

[Unreleased]: https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v2.2.0...HEAD
[2.2.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v1.3.1...v2.0.0
[1.3.1]: https://github.com/HengYangDS/data-department-work-guidelines-film/releases/tag/v1.3.1
[1.3.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/releases/tag/v1.3.0
[1.2.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/releases/tag/v1.2.0
[1.1.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/releases/tag/v1.1.0
[1.0.0]: https://github.com/HengYangDS/data-department-work-guidelines-film/releases/tag/v1.0.0
