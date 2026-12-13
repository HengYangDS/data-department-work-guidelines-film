## Context

See [proposal.md](proposal.md). The rebind follows ETHOS's successor-first adopter cutover: bind the
release in the lane, prove, publish for review, land, and publish the accepted head. The runtime
selection lives in the Git common directory, so binding in the lane moves the whole repository
family at once, and the predecessor stays as the rollback until the landing is accepted.

The lock's platform set is the second subject of this Change. `06cf399` added the exclusion that the
owner's removal of Windows on 25 November requires; `77749ca` landed the December edition without
it, so the lock again carries Windows-only entries that no machine here installs. filmkit and
ddwg-essentials-film declare the same exclusion.

## Goals / Non-Goals

**Goals:**

- Run every gate and lifecycle command of the film, locally and in the hosted jobs, on
  0.2.0-beta.15.
- Keep the 0.2.0-beta.14 runtime as the rollback until the landing is accepted.
- Take Windows out of `uv.lock` again, and read back that no Windows wheel or Windows-only marker
  remains.
- Bring the reported paradigm gaps the repository owns to the state 0.2.0 requires.

**Non-Goals:**

- Changing the film's content, its editions, its pictures or its rendering.
- Moving other supply; a repository's next supply wave carries supply moves.
- A release; the next release runs the release command without `--tag` and carries this Change.

## Decisions

1. **The declaration rows come from the release.** Each archive checksum equals that archive's
   published digest on the release, and the rows equal the file `ethos-0.2.0-beta.15.mise.toml`
   published with it.
2. **The Windows exclusion is restored in this Change.** It is a supply declaration this repository
   owns, the owner's removal of 25 November still holds, and no other Change is in flight to carry
   it. The re-lock must leave every other version where it was; a move outside Windows entries
   stops the task and is read before anything else.
3. **The bind runs now.** The owner asked on 13 December that the rebind proceed. The bind moves the
   runtime of every worktree of the repository; this repository has no other open lane at this
   moment, so nothing in flight meets the new runtime before it rebases.
4. **The installed runtime must equal its manifest.** `hook install` refuses with
   `hook_runtime_payload_mismatch` when the installed runtime holds a file its manifest does not
   list, which a run of its interpreter without `-B` can leave. Every preview by that interpreter
   runs with `-B`, and a payload a run without it touched is reinstalled from its published
   archive.
5. **The generated CI files change only by the projection's patch.** `ethos lane project` previews
   the patch under 0.2.0-beta.15, and only that patch is applied.
6. **The release step loses `--tag` before the next release.** From this runtime on the command
   refuses it. The tracked tree passes no `--tag`; the local release helper is untracked and is
   adjusted as release preparation, outside this Change.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.14 fails under 0.2.0-beta.15] → The lane runs the
  repository's check and the full proof before it proposes. A failure is repaired at its owner, or
  the family binds the retained 0.2.0-beta.14 runtime again.
- [The re-lock moves a version outside the Windows entries] → Decision 2 stops the task; the lock
  stays at its previous content until the move is read and explained.
- [`ethos status` reports a required paradigm gap] → The lane reads `status` right after the
  install; a gap that the product's deterministic repair covers is repaired here, and one it does
  not cover is recorded with its owner and left out of this phase.

## Migration Plan

Move the declaration, lock and install; restore the exclusion and re-lock; bind; check the
projections, run the repository's check, archive and prove the archived head; then propose, read
both forges' review runs, land, and publish `dev` and `main`. To roll back, bind the retained
runtime with `hook install --runtime <0.2.0-beta.14 runtime> --reason <text>` from a Work Lane and
restore the declaration rows and the lock in a new Change.
