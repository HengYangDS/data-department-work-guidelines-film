# Tasks

## 1. Pin and shared rule

- [x] 1.1 Move
      (2026-12-26: `mise lock` wrote ETHOS 0.3.0-beta.1, node 26.15.1, uv 0.14.0 and Vale
      3.33.1 for the declared platforms and pruned 4 stale entries; `mise lock --check --json`
      reports 25 targets with no problem.) `"github:HengYangDS/ethos"` to 0.3.0-beta.1, node to 26.15.1, uv to 0.14.0 and
      `"github:vale-cli/vale"` to 3.33.1 in `.config/mise/config.toml`, then regenerate
      `.config/mise/mise.lock` with native `mise lock`; done when the lock holds those versions
      for the declared platforms and `mise lock --check --json` reports no problem.
- [x] 1.2 Move
      (2026-12-27: `uv lock --upgrade` moved 10 packages; `package.json` names `puppeteer-core`
      26.3.0, `@puppeteer/browsers` 3.3.3 and `prettier` 3.10.3; `npm outdated` reports nothing and
      `check:dependencies` passes in ticket 29206.) the outdated packages in `uv.lock` and `package-lock.json` to the latest stable
      releases, including `puppeteer-core` 26.3.0, `@puppeteer/browsers` 3.3.3 and `prettier`
      3.10.3; done when `uv lock --check` and `npm ls --all --include=dev` pass and `npm outdated`
      reports nothing.
- [x] 1.3 Confirm
      (2026-12-27: after rebasing onto aa89cb6 the base carries the rule from `cc03fc0`; the lane
      edits no rule and `ethos prove --readiness --execute` reports `pass observed`.) `ethos lane repair-paradigm --apply` reports no required gap on the refreshed
      base; done when the shared design rule on derived measures and protected outcomes is in
      `openspec/config.yaml`, inherited from `deliver-the-declared-edition` (cc03fc0).
- [x] 1.4 Rebind
      (2026-12-26: `ethos hook install --root <lane> --runtime <0.3.0-beta.1 runtime> --reason …`
      installed the hooks; rollback digest 2e61104bf81e7deb… (0.2.0).) the repository runtime to 0.3.0-beta.1 with `ethos hook install` and record the
      rollback digest; done when `ethos status --json` reports 0.3.0-beta.1 with no required gap.
- [x] 1.5 Record
      (2026-12-27: the `[Unreleased]` `Changed` block in `CHANGELOG.md` carries the move; `ethos
      lane format --check --json` passes.) the move under `Unreleased` in `CHANGELOG.md`; done when
      `ethos lane format --check --json` passes.

## 2. Verification

- [x] 2.1 Check
      (2026-12-27 on commit 4917b59b: `mise run check` passed under host-admission ticket
      01798314418308011000-29206, admitted 03:46:58, released 03:47:16, exit 0, npm test 35 passed,
      pytest 15 passed; `ethos prove --readiness --execute` reports `pass observed`.) the repository on 0.3.0-beta.1; done when `mise run check` passes and
      `ethos prove --readiness --execute` passes.
