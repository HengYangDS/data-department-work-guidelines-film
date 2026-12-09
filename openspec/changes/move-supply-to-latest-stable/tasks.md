## 1. Supply

- [x] 1.1 Move Node to 26.14.0 and uv to 0.13.13 in `.config/mise/config.toml` and re-lock with
      `mise lock`. Done when `mise lock --check` passes and `mise install --locked` puts both on the
      lane's path. Done on 2026-12-09: both pass, and the tools read `v26.14.0` and `uv 0.13.13`.
- [x] 1.2 Move the hosted job to Mise 2026.12.5 in `.config/ci/verification.toml`. Done when the
      CI projection is regenerated through the native patch and `ethos lane project --check` reports
      conforming. Done on 2026-12-09: the projection patch changed only the version line and the
      check reports conforming. The action's commit pin stays: the projection fixes it, and a hand
      edit drifted the projection, so it moves only through an ETHOS release.
- [x] 1.3 Move the four npm pins and re-resolve `package-lock.json` under the repository's own npm
      configuration. Done when `npm ls --all` passes and the lock's direct entries read the moved
      versions. Done on 2026-12-09: the four direct entries read the moved versions and `undici`
      stays 7.30.2; `npm ci` installs 79 packages.
- [x] 1.4 Move the `coverage` pin in `pyproject.toml` and re-resolve `uv.lock` with the repository's
      own `exclude-newer`, leaving `mlx-audio`, `mlx` and `mlx-metal` at their override. Done when
      `uv lock --check` passes and the lock's entries read the moved versions. Done on 2026-12-09:
      eight entries move, `kernels` and `tomlkit` join with Transformers, nothing leaves, and the
      held three keep their versions.
- [x] 1.5 Record the move under `Unreleased` in `CHANGELOG.md`. Done when the format check passes.
      Done on 2026-12-09.

## 2. Checks

- [x] 2.1 Run the repository's full check on the lane. Done when it passes. Done on 2026-12-09:
      `mise run check` passes in 10.36 s at 1.3 cores (30 npm tests, 16 pytest tests, the format
      check and the dependency check), a light run measured under the host's light-work rule.
- [ ] 2.2 Run the ETHOS proof on the archived head under one host ticket. Done when it passes.
