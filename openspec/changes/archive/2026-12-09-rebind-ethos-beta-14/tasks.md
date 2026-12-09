Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket. No task changes a film source, script, cast, manifest, test or
gate. Every command that runs the new runtime before task 1.2 binds it runs its interpreter as
`<runtime>/python/bin/python -B -I -m ethos.cli` (design decision 2); that interpreter never runs
without `-B`.

## 1. Runtime

- [x] 1.1 Replace the 0.2.0-beta.12 declaration in `.config/mise/config.toml` with the three rows
      of `ethos-0.2.0-beta.14.mise.toml`, keeping the `http:ethos` table form, and lock it again with
      native `mise lock`. Done when each row equals the published row, each checksum equals
      `SHA256SUMS` and that archive's published digest, the lock holds 0.2.0-beta.14 for
      `linux-arm64`, `linux-x64` and `macos-arm64`, no 0.2.0-beta.12 entry remains, the lock's diff
      changes only `http:ethos`, and it keeps `lockfile_version = 3`.
      Met on 2026-12-09: the published asset's three rows equal the declaration in
      `.config/mise/config.toml`, and each checksum equals `SHA256SUMS` (asset sha256 `6d0be931…`)
      and that archive's published digest. `mise lock http:ethos` checked 5 targets, pruned the
      `0.2.0-beta.12` entry, and changed only `http:ethos`, 12 lines each way, with
      `lockfile_version = 3` kept.
- [x] 1.2 Install the locked supply with byte-code writing off, compare the installed runtime's
      files with its manifest's inventory, and bind the repository family to the 0.2.0-beta.14
      runtime with the locked console's `hook install`, keeping 0.2.0-beta.12 as the rollback. Done
      when the installed files equal the manifest's entries with none extra, the selection names
      0.2.0-beta.14 as current and 0.2.0-beta.12 as rollback, and `ethos status --json` reports the
      lane ready under the 0.2.0-beta.14 runtime.
      Met on 2026-12-09: `mise install --locked` found every tool installed, and the installed
      runtime `c9abff8d…` holds exactly its manifest's 13,786 entries, none extra and none missing.
      `hook install` bound the family: `CURRENT` names the 0.2.0b14 runtime `c9abff8d…` and
      `ROLLBACK` the 0.2.0b12 runtime `3e6b10f2…`; `ethos status --json` reports
      `summary.runtime` 0.2.0-beta.14 with no required gap.
- [x] 1.3 Check both generated pipelines with `ethos lane project --check --json` under the
      0.2.0-beta.14 runtime, applying the previewed projection only for the drift it reports. Done
      when the check reports both projections conforming.
      Met on 2026-12-09: the check reported `generated_projection_drift:.github/workflows/ci.yml`,
      the `jdx/mise-action` pin moving from `b44d12e7…` to `924e7c58…`, the pin the 0.2.0-beta.14
      common model declares. The preview's 1,829-byte patch was written to a file, admitted with
      that patch, and applied at the base head; `.gitlab-ci.yml` converged unchanged, and the
      re-check reports both projections conforming.
- [x] 1.4 Read what the `changelog-preamble`, `agents-entry` and `release-rehearsal` obligations
      report on the lane head under the 0.2.0-beta.14 runtime. Done when each gap, or its absence,
      is recorded here.
      Met on 2026-12-09, from the 0.2.0b14 runtime's `repository_paradigm_report` over the tracked
      files (`git ls-files`): `agents-entry` reports
      `repository_paradigm_agents_entry:AGENTS.md`; neither `changelog-preamble` nor
      `release-rehearsal` reports a gap. The existing `code-size` and `authored-name` gaps report
      as before, and report in no status verdict.

## 2. Record and verify

- [x] 2.1 Change the `Unreleased` Changelog entry that names the ETHOS release the repository runs
      so that it names 0.2.0-beta.14. Done when the entry names no other release as the one the
      repository runs and `npm run format:markdown:check` passes.
      Met on 2026-12-09: the `Unreleased` `Changed` entry now reads that the repository runs
      0.2.0-beta.14, and no other release is named as the one it runs; the 0.2.0-beta.10 entry of
      1.3.0 stays as released history. `npm run format:markdown:check` reports every matched file in
      Prettier style.
- [x] 2.2 Run the repository's check on the lane head. Done when `mise run check` passes, and its
      test counts and duration are recorded here.
      Met on 2026-12-09: at `534c53f`, as the child of one host ticket (queued 21:38:10, released
      21:45:44; entry readings pressure 1 and 2393.06M of 3072.00M swap), `mise run check` passed:
      the dependency checks, 30 Node tests, the Markdown check and 16 Python tests in 0.94 s,
      `Finished in 18.25s`. The lines are in `build/evidence/rebind-ethos-beta-14/`.

## Workflow follow-up

- Archive this Change, commit, and prove the archived head once with the full proof.
- Publish the proposal ref, read both forges' review runs, land, publish `dev` and `main`, retire
  the proposal ref, then retire the lane with `ethos lane retire landed`.
