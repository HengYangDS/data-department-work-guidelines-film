## Why

The owner's words of 2026-11-23 14:33 bind this repository's final work: the introduction film and
the essentials film fuse into one film, which lives here, and the essentials repository retires
after the fused film's first release (item G-4 of the films session's record of his words). His
words of 14:30 the same day set the content to the guidelines' latest tag at the edition
(`v10.3.0`, its growth page included), and his 16:14 words cap the whole at 30 minutes (C-8).

The fused film has been derived, narrated and pictured in two chapter copies of this repository
under filmkit's December lane: segments 1 to 13 in `preview-044-ch1-5`, segments 14 to 29 in
`preview-044-ch6-11`, 29 segments and 11 chapters between them, one case throughout — a backtest
that looks strong. The owner approved the narration's 11 rows on 2026-12-06 11:15 (D-119) and left
the two English caption rate declarations standing on his words of 23:40 that day (D-121). The
engine those copies run, filmkit `v0.44.1`, was released on 2026-12-06 (D-120); both copies adopted
it only after a byte comparison with the 0.44.0 outputs (464 same and 6 differ, 544 same and 4
differ, each difference attributed), and their checks pass on it.

This repository still holds the 1.3.1 edition at filmkit `v0.22.3`: 30 segments, 8 chapters,
exactly 1500 seconds, each edition's content in one tree. The December edition differs in every one
of those respects. Landing it is a content-and-engine migration of the repository, and the film's
contract says such a change comes through an accepted Change that reopens review.

The owner's words of 2026-12-07 00:59 defer his hearing of one join (D-122); it does not hold this
landing.

## What Changes

- `pyproject.toml` and `uv.lock` pin filmkit `v0.44.1`; `package.json` and `package-lock.json`
  declare the npm packages at the versions that release names.
- The edition moves to filmkit `v0.45.0` before it ships: `requires-python = ">=3.14,<3.15"`,
  the speaking-rate line `en = 6.90` and the English cast's two rate references, 0.92 and 0.85, on
  the owner's words of 10 December (D-155, D-159, D-160, D-161).
- `content/` becomes the December edition: `content/zh/` and `content/en/` each holding its
  script, pronunciation, readings and voice reference; `film.toml` in the release's declaration;
  the source manifest pinned to `019e53b92b0657061fe2939d20707535d72d5019` with its concept
  contract verified at that commit; the review prompt, its concepts and the entry page as the two
  copies hold them, with the prompt's document count and runtime finding made true of this edition.
  The 1.3.1 tree leaves, its two narration copies included, and the narration stands in each
  edition's script alone, which the release requires.
- The film lasts as long as its narration, rounded up to a whole second, and at most 1800 seconds
  (the owner's 11-23 words, which replaced the exact 1500 seconds); `AGENTS.md`'s Film Contract
  states it, and the film's media and pause requirements follow.
- `film-engine`'s declaration requirement describes the release's declaration: the author,
  delivery folder and credits stand once at the film; each edition's content stands in
  `content/<code>/`; each script declares its title, chapters and performance; an edition's
  duration follows its narration.
- The review reopens. The published 1.3.1 films keep their acceptance; the December edition earns
  its own review after its rebuild, and no earlier review transfers to it.

Out of scope: the picture work the four preview gates found (stills, segment 28's and segment 14's
off-centre stages, thin light, the title card and one sync mark), which follows this landing as the
edition's picture work; the join that cuts thought 25.5's decaying tail, which is an engine Change
at filmkit; the release, the covers and the essentials repository's retirement, which follow the
edition's review.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `film-engine`: a film's declaration and the pinned release describe `v0.44.1` and the current
  edition's comparison.
- `film-production`: the faithful film, its native media, its pause design and its bilingual
  narrative describe the December edition and the runtime its narration sets.

## Impact

- Engine and packages: `pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`. The
  speech-engine hold leaves the lock (`environments = ["sys_platform != 'win32'"]` and the
  mlx-audio, mlx and mlx-metal `override-dependencies`), and the picture packages change: gsap,
  hyperframes and the undici override leave, and `@napi-rs/canvas` 1.2.1 stays, each at the
  version the release names.
- Content: `content/` in both editions, its declaration, concepts, source manifest, review prompt
  and entry page; the narration stands in the scripts, and the 1.3.1 tree leaves.
- Assets: the two editions' reference recordings (Chinese `289d4486…`, English `d0dc2a65…`), the
  film's identity recording `assets/audio/narrator-identity.wav`, and the two covers
  `assets/cover/ddwg-cover-zh.png` and `ddwg-cover-en.png`.
- Contract and history: `AGENTS.md`, `README.md`, `CHANGELOG.md`, and `.config/mise/config.toml`,
  whose `film:*` tasks retire with the engine's old verbs.
- Tests: `tests/test_film.py` and the narration golden receipts follow the release's declaration.
  `tests/picture/` and the picture's composition come with the edition they draw (see What Changes
  below): the twelve chapter copies' module tree lands as `picture/film/` and its bundle as
  `picture/film.js`, so both editions' scenes exist here and the composition test checks the
  tracked bundle against the modules. Five of its test sites quote the 1.3.1 edition's sentences
  and labels — seven expectations once the per-edition loops expand; the edition replaced those
  words, so they are skipped with a stated reason and re-derived by the Change that follows, and
  one wrapping expectation moves to the December rule.
- The Change lands on `dev`; both editions are narrated where their text changed, assembled,
  pictured and reviewed on it. The release and the essentials repository's retirement follow that
  review.
