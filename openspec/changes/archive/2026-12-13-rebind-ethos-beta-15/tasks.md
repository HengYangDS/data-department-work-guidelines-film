Every command named here is light, except the repository's check and its full proof: each runs as the
child of a host ticket. No task changes the film's content, its sources or its pictures.

## 1. Supply

- [x] 1.1 Replace the 0.2.0-beta.14 rows of the `http:ethos` declaration in
      `.config/mise/config.toml` with the `linux-arm64`, `linux-x64` and `macos-arm64` rows of the
      declaration published with 0.2.0-beta.15, under a comment that names the release and the rows
      it takes, and lock again with native `mise lock`. Done when each archive checksum equals that
      archive's published digest, the lock holds 0.2.0-beta.15 for every platform entry for which it
      held 0.2.0-beta.14, its diff changes only `http:ethos`, and it keeps `lockfile_version = 3`.
      Each checksum equals the published digest of its archive on the release, read on 13 December 2026.
      Met: `mise lock` moved the five platform entries to 0.2.0-beta.15 and pruned the
      0.2.0-beta.14 entry, the lock's diff changes only `http:ethos`, and it keeps
      `lockfile_version = 3`.
- [x] 1.2 Restore `environments = ["sys_platform != 'win32'"]` under `[tool.uv]` in
      `pyproject.toml` with the comment `06cf399` wrote, and lock again with native `uv lock`. Done
      when `uv.lock` holds no Windows wheel and names Windows only in its two
      `sys_platform != 'win32'` resolution markers, and no other package's version moved.
      Met: `pyproject.toml` holds the line at 22 under the comment of 21, `uv.lock` names Windows
      twice, both `sys_platform != 'win32'` markers, and its diff removes `colorama` and the
      Windows wheels with no other version moved.
- [x] 1.3 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0-beta.15 runtime with the locked console's `hook install`, keeping 0.2.0-beta.14 as
      the rollback. Done when CURRENT names the 0.2.0-beta.15 runtime and ROLLBACK the
      0.2.0-beta.14 runtime, and `ethos status --json` in the lane reports the lane ready.
      Met: `hook install` reports `pass installed`, CURRENT the 0.2.0-beta.15 runtime `fda39382…`
      and ROLLBACK the 0.2.0-beta.14 runtime `c9abff8d…`; `ethos status` reports the lane
      `pass ready` under 0.2.0-beta.15.

## 2. CI

- [x] 2.1 Check the generated CI files against their projections under 0.2.0-beta.15 and apply
      exactly the patch that `ethos lane project --json` previews. Done when
      `ethos lane project --check --json` reports every projection conforming.
      Met: the check reports `pass conforming`, `applied: false`, no patch and no edit at
      `f2541fc`; both generated files conform with no pin moved.

## 3. Record and check

- [x] 3.1 Repair the reported paradigm gaps that this repository owns, through
      `ethos lane repair-paradigm` where the product plans the edit and by hand where it reports the
      repair only. Done when `ethos status --json` reports the paradigm with no reported gap.
      Met: `ethos status` under 0.2.0-beta.15 reports the paradigm `pass` with no required and no
      reported gap, so no repair was planned.
- [x] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0-beta.15 instead of 0.2.0-beta.14, that `uv.lock` again excludes Windows, the
      release command's loss of `--tag`, and the CI pin that the projection moves, if it moves one.
      Done when the Markdown format check passes.
      Met: the entry was written at `f2541fc`; the Markdown format check passes inside the check
      (`All matched files use Prettier code style!`), and the projection moved no pin.
- [x] 3.3 Run the repository's check on the lane head. Done when `mise run check` passes.
      Met at `f2541fc`, as the child of one host ticket: `mise run check` passes with 29 Node tests
      (22 pass, 7 skipped, 0 fail), the Markdown format check and 16 Python tests, in 14.12 s.

## Workflow follow-up

- Archive this Change and prove the archived head once.
- Publish the proposal, wait for both forges' review jobs (the GitLab pipeline as the child of one
  host ticket until its last guest job ends), land, publish `dev` and `main`, and read the protected
  jobs back; then retire the lane.
- Before the next release, remove `--tag` from the local release helper that passes it.
- ethos-film rebinds in its own Change after this one lands, and its December lane refreshes onto
  the landed head.
