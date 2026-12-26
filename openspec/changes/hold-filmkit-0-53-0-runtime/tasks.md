# Tasks

## 1. Hold the engine's recorded versions

- [ ] 1.1 Hold the ten Python runtime packages at filmkit 0.53.0's record in
      `pyproject.toml` (`[tool.uv] constraint-dependencies`) and lock again; done when
      `uv lock --check` passes and `filmkit build check`'s `python_lock` reports none.
- [ ] 1.2 Hold `puppeteer-core` 26.0.0 and `@puppeteer/browsers` 3.3.1 in `package.json` and
      `package-lock.json`; done when `npm ls --all --include=dev` passes and `npm_packages`
      reports none.
- [ ] 1.3 Hold `"github:vale-cli/vale"` at 3.31.0 in `.config/mise/config.toml` and lock again;
      done when `mise lock --check --json` reports no problem and `register` reports none.
- [ ] 1.4 Set `NOTICE` Prettier to 3.10.3; done when `documents` reports none.
- [ ] 1.5 Record the hold under `Unreleased` in `CHANGELOG.md`.

## 2. Verification

- [ ] 2.1 `filmkit build check` passes and `mise run check` passes on the Change commit;
      `ethos prove --readiness --execute` reports `pass observed`.
