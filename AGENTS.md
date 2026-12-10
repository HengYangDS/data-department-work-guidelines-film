# Agent Entry

Use the installed ETHOS product. Run `ethos status --json` in the target worktree and follow
its current result; the version-matched guidance it reports under
`governance_context.agent_guidance.path` is the operating contract. OpenSpec owns accepted
Change intent and its task progress. Before changing tracked files, obtain a passing current
`ethos lane prewrite` decision for the exact root and paths. This file grants no mutation
authority, and no host state, projection or visible Work Lane does.

## Film Contract

This repository rebuilds the Data Department Work Guidelines film, one
intelligible case carried through eleven chapters, in Chinese and English
editions, from its tracked sources. Source truth, illustrative examples,
technical evidence, model opinion and human listening remain distinct. Each
edition lasts as long as its narration: the whole seconds its speech and
designed pauses give, rounded up, and at most 1800. It carries native 60 fps 2D
picture with the selected narrator, 48 kHz stereo narration, small single-line
captions and no music.

The scripts, casts and picture composition are the reviewed films. Change them
only through an accepted Change that reopens review. A rebuild inherits the
published films' review only by meeting the reproduction standard in
`openspec/specs/film-reproduction`. Preserve natural voiced phrase tails and
thought-group pauses; never reach the runtime by deleting necessary
punctuation or forcing uniform speed.

Generated output belongs under the ignored `build/`. The tracked tree holds
sources only; the films are published as release assets.

The engine is the filmkit release that `pyproject.toml` and `uv.lock` pin.
Never patch the installed engine or copy it back here: an engine change goes
through filmkit's own Change and release, then a lock update here, and a new
engine release keeps the published films only by meeting the reproduction
standard.

## Host and Film Gates

A build needs Apple silicon and three host tools that Homebrew owns: FFmpeg with
VideoToolbox, ExifTool and rsync 3 (`brew install ffmpeg exiftool rsync`).
`filmkit supply` is the only step that reaches the network. The proof sets hold
the portable gates that hosted CI also runs. After `filmkit narrate --edition
all` and `filmkit build all`, with the release assets in
`build/artifacts/release/`, `ethos prove --host --gate film-media --gate
film-reproduction --execute` accepts the films as a host observation, which
issues no proof attestation.
