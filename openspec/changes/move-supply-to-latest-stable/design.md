## Context

See [proposal.md](proposal.md). The film pins each direct dependency exactly, so a later release
enters only by a pin's change, and the two package locks hold the packages below them. Each resolver
holds the 24-hour release age in its own configuration: Mise's `minimum_release_age = "24h"`, npm's
`min-release-age=1` in `.config/npm/npmrc`, which Mise's environment names as npm's user
configuration, and uv's `exclude-newer = "24 hours"`, which `uv.lock` records as a 24-hour span. A
lock written by its own tool therefore takes no release younger than a day.

Where each pin stood when it was read on 29 November 2026, and what this Change does with it:

| Pin                         | File                          | At the base | Latest stable, a day old       | This Change      |
| --------------------------- | ----------------------------- | ----------- | ------------------------------ | ---------------- |
| uv                          | `.config/mise/config.toml`    | 0.13.7      | 0.13.10                        | 0.13.10          |
| Node                        | `.config/mise/config.toml`    | 26.13.1     | 26.13.1                        | kept             |
| Python                      | `.config/mise/config.toml`    | 3.12.16     | 3.12.16 on the 3.12 line       | kept             |
| hatchling                   | `pyproject.toml`, build       | 1.33.0      | 1.33.0                         | kept             |
| coverage                    | `pyproject.toml`, `dev`       | 7.17.0      | 7.17.5                         | 7.17.5           |
| fontTools                   | `pyproject.toml`, `dev`       | 4.68.0      | 4.69.1                         | 4.69.1           |
| pytest                      | `pyproject.toml`, `dev`       | 9.2.0       | 9.2.0                          | kept             |
| pytest-cov                  | `pyproject.toml`, `dev`       | 7.1.0       | 7.1.0                          | kept             |
| pytest-reportlog            | `pyproject.toml`, `dev`       | 1.0.0       | 1.0.0                          | kept             |
| mlx-audio, override         | `pyproject.toml`, `[tool.uv]` | 0.5.8       | 0.6.8                          | kept, decision 3 |
| MLX and mlx-metal, override | `pyproject.toml`, `[tool.uv]` | 0.32.3      | 0.32.5                         | kept, decision 3 |
| @puppeteer/browsers         | `package.json`                | 3.2.7       | 3.3.0                          | 3.3.0            |
| esbuild                     | `package.json`                | 0.28.2      | 0.28.2                         | kept             |
| GSAP                        | `package.json`                | 3.15.1      | 3.15.1                         | kept             |
| HyperFrames                 | `package.json`                | 0.9.46      | 0.9.104                        | kept, decision 2 |
| Prettier                    | `package.json`                | 3.10.1      | 3.10.1                         | kept             |
| puppeteer-core              | `package.json`                | 25.17.0     | 25.19.0                        | 25.19.0          |
| undici, override            | `package.json`                | 7.30.2      | 8.14.0; 7.30.2 the latest of 7 | kept, decision 2 |

Mise 2026.11.14, which the hosted GitHub job installs from `.config/ci/verification.toml`, is also
Mise's latest stable release; it stays with the files ETHOS generates, the workflow's action pins
among them.

Other third-party identities stand in the tracked files outside the manifests, each read on 29
November 2026 against its source:

- Chrome Headless Shell 152.0.7977.30, which HyperFrames 0.9.46 declares as its browser and filmkit
  0.22.3 installs and checks by SHA-256; `NOTICE` names it. Chrome for Testing's Stable build is
  158.0.8127.88; the build moves with the renderer and the engine (decision 2). puppeteer-core
  declares a build of its own, 157.0.8103.50 at 25.17.0 and 158.0.8127.88 at 25.19.0, which the film
  never installs: the engine launches its supplied build by its path.
- The speech models that filmkit supplies, each at the latest revision of its repository:
  Qwen3-TTS-12Hz-1.7B-Base-bf16 at `a6eb4f68` (each cast names it in `content/voice-reference.json`,
  and the golden receipts in `tests/narration/golden/receipts.json` record it), Qwen3-ASR-0.6B-bf16
  at `eae2b51f` and Qwen3-ForcedAligner-0.6B-bf16 at `53c8c0e4`.
- CMUdict at commit `74790861`, the source of the pronunciation contract's English stress in
  `content/voice-performance.json`: its repository's latest commit.
- The fonts in `assets/fonts/`: Noto Sans CJK SC 2.004, its latest release (Sans2.004), and IBM Plex
  Sans 3.005, where IBM Plex Sans 3.6 (`@ibm/plex-sans` 1.3.6, published on 18 November 2026) is
  later (decision 4).

The locks written again move these packages, each published at least 24 hours before it was read:

- Mise's lock: uv alone, 0.13.10 on its five platforms (`linux-arm64`, `linux-arm64-musl`,
  `linux-x64`, `linux-x64-musl` and `macos-arm64`), the lock still at version 3.
- uv's lock: 16 packages, the two pins among them: annotated-doc 0.0.5 to 0.0.7, click 8.5.0 to
  8.5.1, coverage 7.17.0 to 7.17.5, filelock 4.2.7 to 4.3.2, fonttools 4.68.0 to 4.69.1, httpcore2
  2.16.0 to 2.16.2, httpx2 2.16.0 to 2.16.2, huggingface-hub 2.4.0 to 2.5.0, markdown-it-py 4.2.0 to
  4.3.0, miniaudio 1.71 to 1.73, packaging 26.3 to 26.4, pyyaml 6.0.3 to 6.0.4, regex 2026.9.29 to
  2026.11.25, transformers 5.22.1 to 5.24.1, typer 0.27.3 to 0.29.3 and typing-inspection 0.4.4 to
  0.4.5. filmkit stays at its tag `v0.22.3`, commit `e70a437`.
- npm's lock: the two pins and ten packages below them: @hono/node-server 2.1.6 to 2.1.11,
  @swc/helpers 0.5.23 to 0.5.24, ansi-regex 6.5.0 to 6.6.0, devtools-protocol 0.0.1717327 to
  0.0.1724436, hono 4.13.16 to 4.13.23, modern-tar 0.8.6 to 0.8.7, postcss 8.5.32 to 8.5.34,
  source-map-js 1.2.2 to 1.2.4, typed-query-selector 2.12.3 to 2.12.4 and ws 8.22.1 to 8.23.1.

`[tool.uv] override-dependencies` holds the speech engine at mlx-audio 0.5.8 and MLX 0.32.3, so that
every thought the repair of 2 November 2026 left unchanged reproduces its v1.1.0 recording from its
seed; its comment leaves the move to the next full production. While it stands, `uv pip check`
reports the override as an incompatibility with filmkit's own mlx-audio pin, so the dependency check
relies on the frozen sync check instead.

## Goals / Non-Goals

**Goals:**

- Every third-party pin of the film and every locked package at its latest stable release at least a
  day old, except where design decision 2 or decision 3 or 4 keeps it.
- The film's dependency check passing on the moved supply.

**Non-Goals:**

- Changing the films' content, picture or sound, cutting an edition, or tagging a release.
- Moving filmkit, the Python line, the ETHOS pin or the files ETHOS generates.
- Changing any source, test, gate or CI file.

## Decisions

1. **Each lock is written by its own tool, and each resolver's age decides.** The pins move by hand
   to the latest stable releases read above; `mise lock`, `uv lock --upgrade`, and `npm install`
   followed by `npm update` write the three locks. The versions are those of the reading on 29
   November 2026: a release that ages past a day before the landing waits for the next move of the
   supply, and the resolvers admit none younger. Compared: a list kept here and applied to the locks
   by hand, which would edit generated files.
2. **HyperFrames and the undici override stay with the engine.** filmkit 0.22.3 refuses a film whose
   installed HyperFrames is not 0.9.46 (`require_renderer` in its `picture/rendering.py`), and the
   engine stays at that tag by the owner's direction, so HyperFrames stays. The override selects
   undici 7.30.2 for HyperFrames 0.9.46, which declares 7.30.1; 7.30.2 is the latest release of that
   major, and undici 8 under HyperFrames 0.9.46 could be qualified only by a render, which the
   freeze leaves out. Both move when the film adopts a newer engine.
3. **The speech engine's hold stays.** mlx-audio 0.6.8 and MLX 0.32.5 would narrate some thoughts
   differently from their v1.1.0 recordings, which the freeze keeps as released and the hold's
   comment leaves to the next full production. The lock moves the packages below the speech engine
   within its declarations, as the move of 3 November 2026 did under the same hold.
4. **The fonts stay with the picture.** IBM Plex Sans 3.6 adds currency signs and punctuation to
   3.005, and the faces draw every frame, so a new face is a change of the picture, which the freeze
   keeps as released. The fonts stay; a move of the faces belongs to an edition.
5. **`NOTICE` follows the lock.** It names the software the build installs at its version:
   puppeteer-core 25.19.0 and @puppeteer/browsers 3.3.0 replace 25.17.0 and 3.2.7, and every other
   version it names stays.
6. **The Changelog states the move once,** in one line under `Changed` in `Unreleased`: the five
   pins, the most consequential packages the locks move, what stays with the engine, and that no
   film is rebuilt.

## Risks / Trade-offs

- [puppeteer-core 25.19.0 or @puppeteer/browsers 3.3.0 changes the browser checks or the supply] →
  The supply installs the pinned Chrome build by version and refuses one whose SHA-256 differs. The
  repository's picture tests run the composition on the engine's canvas stand-in and launch no
  browser, so the next build's geometry and cover checks, which launch it through puppeteer-core,
  are the first to exercise the new release.
- [A moved Python package changes a take or a check, Transformers 5.24.1 or huggingface-hub 2.5.0
  among them] → No take is narrated in this Change; the repository's check in task 2.1 runs the
  Python tests, and a later production narrates under the film's own acceptance. The speech engine
  itself stays (decision 3).
- [A newer release ages past a day before the landing] → It waits for the next move of the supply;
  the resolvers admit none younger.

## Migration Plan

Land the proposal, then the supply step, run the repository's check, and archive, prove and publish
as the film's lanes do. To roll back, restore the pins and the three locks of the base in a new
Change.
