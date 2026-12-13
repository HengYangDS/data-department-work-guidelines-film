# Data Department Work Guidelines: Film

The Data Department Work Guidelines [film](https://github.com/HengYangDS/data-department-work-guidelines), in Chinese and English editions, and everything needed to rebuild it from source.

Each edition explains the guidelines' current charter and its six topics as one intelligible case — a backtest that looks strong — carried through eleven chapters from the question the work serves to the records that show what it established, with illustrative examples from a data department's work. Each edition lasts as long as its narration: the whole seconds its speech and designed pauses give, rounded up, and at most 1800. It is native 60 fps 2D picture in 16:9, 48 kHz stereo narration in one synthetic voice, small single-line captions and no music. Each comes as a UHD master and a 1080p film, each with its captions drawn in the picture and again without them; the player's captions control switches between the two.

Author: Yang HENG.

## The films

All four films of each edition are built from the tagged source, and a release page publishes its record: the captions, transcripts, covers, independent review records and `SHA256SUMS`. By the repository owner's decision of 16 November 2026, the page of the current edition also carries one film to watch per edition, the 1080p film with its captions drawn in; the UHD masters and the films without captions are not published, and `content/release.json` and `SHA256SUMS` record the size and SHA-256 of all eight films. The release record `content/release.json`, which `filmkit release` writes when an edition is released, records each asset's name, size and SHA-256, the digests of the soundtrack and of the two staged pictures, with captions and without them, that each edition was made from, and those of the film-bound sources: the scripts, casts, pronunciations and readings, reference recordings, source manifest, covers, fonts, composition and entry page whose exact bytes the build reads. The independent review of the December edition scored the Chinese edition 96.9 and the English edition 98.5 out of 100, with every one of the Chinese edition's twelve dimensions at 95 or above and no material finding in either edition; the English edition's narration performance stands at 94 on one thought's rate, left open and carried by the engine's narration Change. The published review records list its notes. That review scores the audio from automated evidence; human listening is a separate acceptance.

The films of `v2.0.0` are the current editions, and its page carries the 1080p captioned film of each; the pages of `v1.3.1`, `v1.3.0`, `v1.2.0` and `v1.0.0` keep their records only. A release that changes only how the films are built publishes no films of its own, and its tag names the source that rebuilds them.

## Rebuilding the films

The films are built by [filmkit](https://github.com/HengYangDS/filmkit), the film engine, at the release that `pyproject.toml` pins by its tag `v0.45.0` and `uv.lock` by its commit; this repository holds the film's sources and none of the engine's. A rebuild needs an Apple-silicon Mac with [mise](https://mise.jdx.dev), which installs the locked Node, Python, uv and ETHOS, and three Homebrew tools: FFmpeg with VideoToolbox, ExifTool and rsync 3.

```bash
brew install mise ffmpeg exiftool rsync
```

```bash
mise install --locked
```

```bash
mise run bootstrap
```

`filmkit supply` is the only step that reaches the network. It installs the browser build that the locked renderer pins and the three speech models at their pinned revisions below `build/runtime/tool-cache/`, and checks each against its pinned SHA-256. Set `HF_ENDPOINT` to a Hugging Face mirror where the hub is unreachable.

```bash
uv run --frozen --offline filmkit supply
```

`filmkit narrate --edition all` then narrates both editions from the seeds in their casts and aligns and transcribes them, and `filmkit build all` assembles the soundtracks and captions, renders each edition's picture with its captions and again without them, compares the two at every frame, packages the films and verifies every film, offline and only under `build/`. On an M5 Max the narration takes about 25 minutes, and each of the four picture renders takes 19 to 29.

```bash
uv run --frozen --offline filmkit narrate --edition all
```

```bash
uv run --frozen --offline filmkit build all
```

The stages also run one at a time, through `filmkit check`, `filmkit narrate`, `filmkit build sound`, `filmkit build picture`, `filmkit build package` and `filmkit verify --technical-only`.

## Comparing a rebuild with the published films

Download the release assets into `build/artifacts/release/` and compare:

```bash
gh release download v2.0.0 --repo HengYangDS/data-department-work-guidelines-film --dir build/artifacts/release
```

```bash
uv run --frozen --offline filmkit verify --release build/artifacts/release
```

The comparison refuses a published asset or a film-bound source that differs from the release record, and accepts a published review only when it binds the published films and the current script and composition. It then compares the rebuild layer by layer: each soundtrack and each edition's two staged picture documents, with captions and without them, must hold the recorded bytes, the captions, transcripts and covers the published bytes, and each of the eight films must have the published frame count, decoded audio, streams, chapters and tags, with every decoded frame's PSNR at or above the floor the record holds, 45 dB for each film. The films are not compared byte for byte: packaging stamps each film with the time it was made, and two renders of one stage need not encode the same bytes. Since `v1.3.0` each published picture was drawn in Chrome's software rasterizer, and two such renders of one Chinese picture differed at no frame by the engine's every-frame scan; the pictures of earlier releases were captured on the GPU, and the first rebuild of `v1.0.0` measured 51.5 dB at its lowest frame. The report goes to `build/evidence/reproduction/report.json`.

## Checks

`mise run check` runs the picture and Python test suites and the Markdown format check. The picture tests check that `picture/film.js` is the bundle of the modules under `picture/film/` and run the composition of each edition on the engine's headless runtime. The repository is governed by [ETHOS](https://github.com/HengYangDS/ethos): `ethos prove --full --execute` runs the portable proof that hosted CI also runs, including the `film-checks` gate, which runs the film's Python tests through the installed engine, and after a rebuild `ethos prove --host --gate film-media --gate film-reproduction --execute` verifies the films and their reproduction on this host. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to change, verify, rebuild and release the films.

## Layout

| Path                            | Contents                                                                                                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/`                      | The film's declaration `film.toml`, each edition's script, cast, pronunciation and readings, the review prompt and concepts, the entry page and source manifest. |
| `picture/`                      | The picture composition: its modules under `picture/film/`, the bundle `picture/film.js` that the engine reads, and the page and styles that stage it.           |
| `assets/`                       | The narrator's identity and reference recordings, the covers and the fonts.                                                                                      |
| `tests/`                        | The film's tests: its composition against both scripts, its retained narration receipts, its declaration and players.                                            |
| `openspec/`                     | The accepted specification and any open Change.                                                                                                                  |
| `system/gates.toml`, `.config/` | The ETHOS gates, the check policies, the CI declaration and the locked toolchain with its tasks.                                                                 |

## License

The code is licensed under the [MIT License](LICENSE). The films' content, which is the scripts, casts, pronunciations and readings, the narrator's reference recordings, the covers, and the films, captions and transcripts built from them, is licensed under [Creative Commons Attribution 4.0 International](LICENSES/CC-BY-4.0.txt). The fonts in `assets/fonts/` keep the SIL Open Font License 1.1, whose texts lie beside them. [NOTICE](NOTICE) names the content's paths, the third-party software and models the build installs under their own licenses, and where the narrator's voice came from.
