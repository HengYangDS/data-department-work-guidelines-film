## Context

See [proposal.md](proposal.md). The selection is a tracked file, so the pin moves each checkout that
picks up the landing. ETHOS's own family binding is not touched: the hook's CURRENT names a runtime
under ETHOS's installations folder, not Mise's install path, and a GitHub-pinned release installs
to a different folder of Mise's store than the `http:ethos` table did. The bound console therefore
runs the same release before and after this Change.

## Goals / Non-Goals

**Goals:**

- Select 0.2.0-beta.15 through the one pin the release publishes, with `locked_verify_provenance`
  on, so that no adoption step reads the selection as a conflict.
- Keep every other lock entry as it is: same versions, checksums and platform rows.

**Non-Goals:**

- Moving the version; beta.15 stays.
- Changing the film, its editions, scripts, pictures or reproduction records.

## Decisions

1. **The bare pin replaces the table.** ETHOS's distribution spec requires one entry,
   `"github:HengYangDS/ethos" = "<version>"` under `[tools]`, with `locked_verify_provenance = true`
   under `[settings]` and no other option for that tool; the release's own `ethos adopt` and
   `ethos lane repair-paradigm --pin` write exactly that and read the table as an `adoption_conflict`.
   The archives are the same bytes: a full `mise lock` reads each platform's asset from the release
   and records its digest, which the Change compares with the row the table held.
2. **The edit is made by hand, not through `ethos lane repair-paradigm --pin`.** The repair ships
   with its own patch; filmkit's Change `ethos-github-pin` recorded that dmgr's run of it carried a
   129 KB patch with front-matter state changes. This Change is three declaration lines and the
   lock, each checked against ETHOS's published form.
3. **The lock is regenerated whole.** `mise lock` re-resolves every tool, so the Change accepts its
   result only where every entry but ETHOS's keeps its version and checksum; a full lock also prunes
   rows the declarations no longer own.
4. **The two musl platforms stay declared.** The table maps them onto the glibc archives because the
   release publishes no musl build; filmkit's pin lock wrote all five declared platforms, the two
   musl ones against the glibc archives, so this declaration and lock stay as they are.
5. **The provenance record is not an attestation check by itself.** ETHOS's provenance page records
   that Mise has no option naming a GitHub attestation's signer workflow or source ref, so a lock's
   `provenance = "github-attestations"` records that Mise checked the archive against the
   attestation; it proves neither the signer nor the ref. The Change says what the install checked
   and no more.

## Risks / Trade-offs

- **A full lock moves another tool.** Accepted only where every other entry keeps its version and
  checksum; otherwise the lock's diff is read entry by entry and the Change stops for the owner.
- **The install path moves in Mise's store.** The GitHub pin installs below a different folder than
  the table did; ETHOS's family hook names its own installations folder, so the bound runtime does
  not move. A worktree that still carries the old declaration keeps the old folder.
- **Hosted jobs verify provenance without a token.** Every install asks GitHub's attestation API
  for ETHOS, so the hosted job's `mise install --locked` is subject to GitHub's unauthenticated
  rate limit. The proposal branch's hosted run is the acceptance; if it fails there, a token is
  passed to that step in `.github/workflows/ci.yml`.
- **Provenance is recorded, not proven.** The lock's `provenance` field names no signer or source
  ref.
