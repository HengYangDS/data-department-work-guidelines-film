## Why

The repository selects ETHOS 0.2.0-beta.15 through the `http:ethos` table and its platform rows
copied from the release packet (Change `rebind-ethos-beta-15`, landed 13 December 2026). The
release now installs through one pin, `"github:HengYangDS/ethos" = "<version>"` under `[tools]`,
with `locked_verify_provenance = true` under `[settings]` and no other option for that tool, and
reads a configuration that holds the `http:ethos` table as an `adoption_conflict`
(`docs/architecture/adoption-profiles.md` and `openspec/specs/distribution/spec.md` in the ETHOS
checkout, read 16 December 2026).

The owner asked on 16 December, relayed by the 工具供应链 session at 21:02, that this repository
move now. filmkit's Change `ethos-github-pin` landed on 0.2.0-beta.15 the same day, and its forced
reinstall logged the release's GitHub artifact attestations verified with no `GH_TOKEN` or
`GITHUB_TOKEN` in the environment. Unproved in both: that a lock record with `provenance =
"github-attestations"` names the attestation's signer workflow or source ref, because Mise has no
option that binds either.

What the pin changes here: an install checks each archive against its GitHub artifact attestation
as well as the digest its `SHA256SUMS` lists, and the lock records `provenance =
"github-attestations"`.

## What Changes

- `.config/mise/config.toml`: `[settings]` gains `locked_verify_provenance = true`; the
  `[tools."http:ethos"]` table and its platform sub-table leave, and
  `"github:HengYangDS/ethos" = "0.2.0-beta.15"` takes their place under a comment that names the
  release.
- `.config/mise/mise.lock`: regenerated with native `mise lock`; every ETHOS entry names its
  platform's archive and carries `provenance = "github-attestations"`, and every other entry keeps
  its version, checksum and platform rows.
- Install the locked supply and read the installed console's version; each ETHOS digest equals the
  row the table held.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The pin changes the governance runtime's distribution form, not the film, its editions, its
sources or its gates, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`. Out of scope: the film's
scripts, casts, pictures and reproduction records; the ETHOS version itself, which stays
0.2.0-beta.15; the lane `work/20261215-settle-scene-01s-five-findings`, which keeps its own
Change; and the host's `http-ethos` installation, which the 工具供应链 session removes once every
adopter has moved.

Every command named here is light except the repository's check and its full proof, which each run
as the child of one host ticket.
