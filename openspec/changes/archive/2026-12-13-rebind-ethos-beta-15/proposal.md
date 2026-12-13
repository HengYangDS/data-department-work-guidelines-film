## Why

The repository declares and runs ETHOS 0.2.0-beta.14. ETHOS 0.2.0-beta.15, published on
13 December 2026, is its latest release, and the owner asked on 13 December that the rebind proceed
rather than wait for the next day's wake-up. The governing runtime moves in ETHOS's release wave and
in a Change of its own, not in a supply Change. On 28 November 2026 the owner exempted ETHOS's own
releases from the 24-hour release age.

What 0.2.0-beta.15 changes that bears on this repository (a selection; the release's changelog
entry is the full list):

- **BREAKING**: `ethos land --release` no longer accepts `--tag`. The tag name derives from the
  committed `VERSION`, and a workflow that passes `--tag` has it refused as an unknown argument.
  This repository's next release runs the command without it.
- **BREAKING**: the agent guidance under `governance_context.agent_guidance` no longer has
  `sections`. Each reader role carries the whole page it reads, bound by its digest, and the
  page's `nonblank_lines`; a tool that read `sources[].sections` finds no such field.
- **BREAKING**: docs health drops the `plan-discoverability` dimension and the `unindexed_plans`
  field.
- `ethos status` evaluates the repository paradigm and joins its required gaps to the verdict, so a
  tree that fails the paradigm reads `block` where it read `pass`.
- A full proof reads generated-artifacts residue before its first gate and ends at once when the
  provider refuses some; a failed gate carries a bounded excerpt of its output under
  `data.checks[].failure_output`.

The same Change carries the supply item the owner's removal of Windows holds on this repository:
the lock solves for every platform, Windows wheels included, because `77749ca`, which landed the
December edition, dropped the `environments` key that `06cf399` had added. filmkit and
ddwg-essentials-film already declare the exclusion.

## What Changes

- Replace the 0.2.0-beta.14 rows of the `http:ethos` declaration in `.config/mise/config.toml` with
  the `linux-arm64`, `linux-x64` and `macos-arm64` rows of the declaration published with
  0.2.0-beta.15, under a comment that names the release, and lock again with native `mise lock`.
- Restore `environments = ["sys_platform != 'win32'"]` under `[tool.uv]` in `pyproject.toml` and lock
  again, so the lock holds no Windows wheel or Windows-only marker.
- Bind the repository family to the 0.2.0-beta.15 runtime with the locked console's
  `hook install`, keeping 0.2.0-beta.14 as the rollback.
- Apply the projection patch that `ethos lane project` previews to the generated CI files, and
  repair the reported paradigm gaps that the product's own repair covers.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The bind changes the governance runtime and the lock's platform set, not the film's content,
its commands or its packaging, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock`, `pyproject.toml`, `uv.lock`, the generated CI
files that the projection patch names, `CHANGELOG.md` and the repository-common runtime selection
under the Git common directory, which moves every worktree of the repository at once. Out of scope:
the film's content, sources and pictures, its editions, any other supply, and a release; the next
release carries this Change.
