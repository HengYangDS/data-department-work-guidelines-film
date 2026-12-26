# Tasks

## 1. Hold the engine's recorded versions

- [x] 1.1 Hold
      (2026-12-27: `constraint-dependencies` now lists the ten drifted packages at filmkit
      0.53.0's record beside the seven already held; `uv lock` moved the ten back and the lock
      matches `released.json`'s 53 Python packages with no drift.) the ten Python runtime
      packages at filmkit 0.53.0's record in `pyproject.toml` (`[tool.uv]
    constraint-dependencies`) and lock again; done when `uv lock --check` passes and
      `filmkit build check`'s `python_lock` reports none.
- [x] 1.2 Hold
      (2026-12-27: `package.json` names `puppeteer-core` 26.0.0 and `@puppeteer/browsers`
      3.3.1; `package-lock.json` integrity matches the record for all five recorded packages;
      `npm ci --include=dev` passed in the `mise run check` ticket 78206.) `puppeteer-core`
      26.0.0 and `@puppeteer/browsers` 3.3.1 in `package.json` and `package-lock.json`; done
      when `npm ls --all --include=dev` passes and `npm_packages` reports none.
- [x] 1.3 Hold
      (2026-12-27: `.config/mise/config.toml` pins Vale 3.31.0 and `mise lock --check --json`
      reports no problem for the declared platforms.) `"github:vale-cli/vale"` at 3.31.0 in
      `.config/mise/config.toml` and lock again; done when `mise lock --check --json` reports
      no problem and `register` reports none.
- [x] 1.4 Set
      (2026-12-27: `NOTICE` states Prettier 3.10.3, the version `package.json` holds.) `NOTICE`
      Prettier to 3.10.3; done when `documents` reports none.
- [x] 1.5 Record
      (2026-12-27: the `[Unreleased]` `Changed` block in `CHANGELOG.md` carries the hold after
      `ethos lane format --apply` rewrote it; `ethos lane format --check --json` passes.) the
      hold under `Unreleased` in `CHANGELOG.md`.

## 2. Verification

- [x] 2.1
      (2026-12-27 on commit e5831a2: `filmkit build check` passes after `filmkit supply` and
      the lane's ignored supply cache; `mise run check` passed under host-admission ticket
      78206, queued 06:46:11, admitted 06:51:46, released 06:52:02, exit 0, pytest 15 passed;
      `ethos prove --readiness --execute` reports `pass observed`.) `filmkit build check`
      passes and `mise run check` passes on the Change commit; `ethos prove --readiness
    --execute` reports `pass observed`.
