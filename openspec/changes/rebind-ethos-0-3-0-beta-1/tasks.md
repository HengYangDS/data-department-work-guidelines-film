# Tasks

## 1. Pin and shared rule

- [ ] 1.1 Move `"github:HengYangDS/ethos"` to 0.3.0-beta.1, node to 26.15.1, uv to 0.14.0 and
      `"github:vale-cli/vale"` to 3.33.1 in `.config/mise/config.toml`, then regenerate
      `.config/mise/mise.lock` with native `mise lock`; done when the lock holds those versions
      for the declared platforms and `mise lock --check --json` reports no problem.
- [ ] 1.2 Move the outdated packages in `uv.lock` and `package-lock.json` to the latest stable
      releases, including `puppeteer-core` 26.3.0, `@puppeteer/browsers` 3.3.3 and `prettier`
      3.10.3; done when `uv lock --check` and `npm ls --all --include=dev` pass and `npm outdated`
      reports nothing.
- [ ] 1.3 Confirm `ethos lane repair-paradigm --apply` reports no required gap on the refreshed
      base; done when the shared design rule on derived measures and protected outcomes is in
      `openspec/config.yaml`, inherited from `deliver-the-declared-edition` (cc03fc0).
- [ ] 1.4 Rebind the repository runtime to 0.3.0-beta.1 with `ethos hook install` and record the
      rollback digest; done when `ethos status --json` reports 0.3.0-beta.1 with no required gap.
- [ ] 1.5 Record the move under `Unreleased` in `CHANGELOG.md`; done when
      `ethos lane format --check --json` passes.

## 2. Verification

- [ ] 2.1 Check the repository on 0.3.0-beta.1; done when `mise run check` passes and
      `ethos prove --readiness --execute` passes.
