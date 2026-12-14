## 1. Supply

- [x] 1.1 Move Node to 26.15.0 and uv to 0.13.15 in `.config/mise/config.toml` and re-lock with `mise lock`. Done
      when `mise lock --check` passes and `mise install --locked` puts both on the lane's path.
- [x] 1.2 Move `mise_version` to 2026.12.7 in `.config/ci/verification.toml` and regenerate the workflow through
      ETHOS's native projection. Done when `ethos lane project --check` reports the projection conforming. Done on 2026-12-14: the re-projected file differs in
      the one version line and `lane project --check` reports conforming.
- [x] 1.3 Record the move and the three holds (the action pin, the puppeteer pair, `python`'s declared line) under
      `Unreleased` in `CHANGELOG.md`. Done when the format check passes. Done on 2026-12-14.

## 2. Checks

- [x] 2.1 Run the repository's full check on the lane. Done when it passes, with its wall time and cores recorded
      against the host's light-work rule. Done on 2026-12-14: `mise run check` passes in 19.0 s at
      1.26 cores, light by both measures, after `uv sync --frozen --offline` and `npm ci --include=dev`.
