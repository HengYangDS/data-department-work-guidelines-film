## Context

See [proposal.md](proposal.md). The films of 1.3.1 stay as released, and the department head's
direction of 2026-12-09 admits one move: the locked ETHOS release. The rebind follows ETHOS's
successor-first adopter cutover — bind the release in the lane, prove, publish for review, land and
publish the accepted head — and keeps the runtime this repository binds today as the rollback.

**The published declaration.** `ethos-0.2.0-beta.14.mise.toml` (807 bytes, sha256 `f37efc90…`)
holds three rows, one per platform, each `bin_path = "ethos/bin"`. Read on 2026-12-09: the file's
bytes equal the asset's published digest, and each row's checksum equals both the release's
`SHA256SUMS` and that archive's published digest. The rows are:

```toml
[tools."http:ethos"]
version = "0.2.0-beta.14"

[tools."http:ethos".platforms]
linux-arm64 = { url = "https://github.com/HengYangDS/ethos/releases/download/v0.2.0-beta.14/ethos-0.2.0-beta.14-linux-arm64.tar.gz", checksum = "sha256:e8f7d48de447a61a5a8275944fcf1198241168101d36399e844e5c9d909d750a", bin_path = "ethos/bin" }
linux-x64 = { url = "https://github.com/HengYangDS/ethos/releases/download/v0.2.0-beta.14/ethos-0.2.0-beta.14-linux-x64.tar.gz", checksum = "sha256:1519aa556329560f935b3396d8e478aa6ee98f13733e1b0fbafcf46b4c778aac", bin_path = "ethos/bin" }
macos-arm64 = { url = "https://github.com/HengYangDS/ethos/releases/download/v0.2.0-beta.14/ethos-0.2.0-beta.14-macos-arm64.tar.gz", checksum = "sha256:50da652009625bafc9fc942bac1039783d76c9e4db90972ee301996bd1ff2aee", bin_path = "ethos/bin" }
```

**What the repository already does.** `.config/mise/config.toml` sets `lockfile_platforms` to the
five platforms the lock holds besides Windows, so `mise lock` keeps them and this move changes only
`http:ethos`. No step runs `mise lock --upgrade`, so no other tool moves.

## Goals / Non-Goals

**Goals:**

- Run every gate and lifecycle command of the film, locally and in the hosted jobs, on
  0.2.0-beta.14.
- Keep the 0.2.0-beta.12 runtime as the rollback until the landing is accepted.

**Non-Goals:**

- Changing the films' content, picture or sound, cutting an edition, or tagging a release.
- Changing any source, test, gate or declared command of the film.
- Meeting the changelog-preamble, `agents-entry` or release-rehearsal obligations: this Change reads
  what they report and leaves each to a later Change.
- Moving other supply or widening the Mise floor; no step runs `mise lock --upgrade`.

## Decisions

### 1. The pin takes the published rows unchanged

The three rows go into the `[tools."http:ethos"]` table the repository holds, under a comment that
names the release and the rows it takes, after each checksum is checked against `SHA256SUMS` and the
published asset digest. Copying the published declaration rather than composing rows keeps one
source for the URLs and checksums. The lock keeps `lockfile_version = 3`.

### 2. The installed interpreter never runs without `-B`

`installed-image-bytecode-refuses-hook-install`, a defect open at this tag: a single run of the
installed runtime's interpreter that writes byte code leaves a file the runtime's manifest does not
list, and `hook install` then refuses with `hook_runtime_payload_mismatch`. The repair is
`mise uninstall` and `mise install` of the release. Every command that runs the new runtime runs it
as `<runtime>/python/bin/python -B -I -m ethos.cli`, the form the lane start reports as
`runner_bootstrap`, until the bind is done; the installed files are compared with the manifest's
inventory before `hook install`. The same workaround is recorded in the sibling governed repository
ddwg-essentials-film's archived 0.2.0-beta.12 Change.

### 3. The bind is `hook install` from the locked console

`hook install` from the 0.2.0-beta.14 console binds the family and sets the 0.2.0-beta.12 runtime as
the rollback, which is the pattern every earlier rebind here used. The selection is read back from
`.git/ethos/runtime/CURRENT` and `ROLLBACK`, and `ethos status --json` must report the lane ready
under 0.2.0-beta.14.

### 4. The projection check is the reading

`.gitlab-ci.yml` and `.github/workflows/ci.yml` are projections of `.config/ci/`. This Change
changes no input of that projection, so `ethos lane project --check` is expected to report both
conforming; the previewed patch is applied only for drift it reports, never by hand.

### 5. The Changelog states the move once

The `Unreleased` entry that names the release the repository runs is edited to name 0.2.0-beta.14,
beside the earlier entries that record the move from 0.2.0-beta.10. No edition, no film and no other
supply entry changes.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.12 fails under 0.2.0-beta.14] → The release's own report says
  no governed tree met a new required gap at its candidate, but it does not name every tree. If this
  lane meets a failure, it is repaired at its owner, or the repository restores the 0.2.0-beta.12
  declaration in a new Change and binds the retained runtime.
- [A local verdict depends on the launch environment] → Every proof launches as the generated hosted
  job does, `mise exec --locked --`. The runtimes the lane start reports launch the runtime that the
  repository binds, not the lane's locked tools.
- [The bind refuses for a byte-code file] → Decision 2 keeps every run under `-B`; a refusal is
  repaired with `mise uninstall` and `mise install` of the release before the bind is retried.
- [GitLab-hosted CI is not qualified by this release] → The proposal's GitLab pipeline, run on this
  host's guests under a host ticket, qualifies it for this repository before the landing.

## Migration Plan

Replace the declaration and lock it, install the locked supply, bind the runtime and read the
selection back, check the projections, record the move, run the repository's check, archive the
Change and prove the archived head; then propose, read both forges' review runs, land and publish
`dev` and `main`. To roll back the release, restore the 0.2.0-beta.12 declaration in a new Change,
lock and install it, and bind the retained runtime with the current console's
`hook install --runtime <0.2.0-beta.12 runtime>`.
