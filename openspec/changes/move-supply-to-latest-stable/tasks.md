Every command named here is light, except the repository's check, which runs as the child of a host
ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host rules.
No task changes a film source, script, cast, manifest, picture, test, gate or CI file.

## 1. Supply

- [ ] 1.1 Move the pins that the design's table moves to their latest stable releases at least a day
      old: `uv` in `.config/mise/config.toml`, `coverage` and `fonttools` in the `dev` group of
      `pyproject.toml`, and `puppeteer-core` and `@puppeteer/browsers` in `package.json`; then write
      the three locks with `mise lock`, `uv lock --upgrade --python 3.12`, and
      `npm install --include=dev` followed by `npm update --include=dev`. Done when Mise's lock
      changes only uv, `uv.lock` still pins filmkit's tag `v0.22.3` at commit `e70a437`, and every
      version the locks move to was published at least 24 hours before it was read.
- [ ] 1.2 Install and check the moved supply with `mise install --locked` and `mise run bootstrap`,
      whose dependency check follows it. Done when both pass.
- [ ] 1.3 Name puppeteer-core 25.19.0 and @puppeteer/browsers 3.3.0 in `NOTICE`, and record the move
      under `Changed` in the Changelog's `Unreleased` section (design decisions 5 and 6). Done when
      `npm run format:markdown:check` passes.

## 2. Check

- [ ] 2.1 Run the repository's check, `mise run check`, on the lane's head once the supply step has
      landed, as the child of one host ticket. Done when it passes, and the count of tests is
      recorded here.
