Every command named here is light, except the repository's check, which runs as the child of a host
ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host rules.
No task changes a film source, script, cast, manifest, picture, test, gate or CI file.

## 1. Supply

- [x] 1.1 Move the pins that the design's table moves to their latest stable releases at least a
      day old: `uv` in `.config/mise/config.toml`, `coverage` and `fonttools` in the `dev` group of
      `pyproject.toml`, and `puppeteer-core` and `@puppeteer/browsers` in `package.json`; then
      write the three locks with `mise lock`, `uv lock --upgrade --python 3.12`, and
      `npm install --include=dev` followed by `npm update --include=dev`. Done when Mise's lock
      changes only uv, `uv.lock` still pins filmkit's tag `v0.22.3` at commit `e70a437`, and every
      version the locks move to was published at least 24 hours before it was read. Mise's lock
      changes uv alone, 0.13.7 to 0.13.10 on its five platforms; `uv.lock` pins `e70a437`; 16
      Python and 12 npm packages move, each published at least 24 hours before it was read on 29
      November 2026.
- [x] 1.2 Install and check the moved supply with `mise install --locked` and `mise run bootstrap`,
      whose dependency check follows it. Done when both pass. Both pass: every locked tool was
      installed, and the frozen sync, the lock check and `npm ls --all --include=dev` pass. The hold
      of design decision 3 keeps `uv pip check` out of the dependency check, as before.
- [x] 1.3 Name puppeteer-core 25.19.0 and @puppeteer/browsers 3.3.0 in `NOTICE`, and record the move
      under `Changed` in the Changelog's `Unreleased` section (design decisions 5 and 6). Done when
      `npm run format:markdown:check` passes. The Markdown check passes.

## 2. Check

- [x] 2.1 Run the repository's check, `mise run check`, on the lane's head once the supply step has
      landed, as the child of one host ticket. Done when it passes, and the count of tests is
      recorded here. Passed on `f84a59d`: 30 Node tests and 16 Python tests.
