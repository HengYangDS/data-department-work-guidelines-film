## Context

See [proposal.md](proposal.md). The film pins filmkit v0.53.0 (`df2e7f6d`) at commit `1f50ac4` of
`declare-the-boundaries-chapter`. The engine's `check` node holds the versions `NOTICE`, `README.md`
and `CONTRIBUTING.md` state for packages the manifest or lock holds; `NOTICE:37` names filmkit 0.49.1.
The engine also records its own version and `released.json` digest in every stage record, so the
stages recorded under the trial's path pin (0.52.1) are stale on 0.53.0.

## Goals / Non-Goals

**Goals:** the film's `check`, `narrate` and picture gates pass on filmkit 0.53.0.

**Non-Goals:** any change to the film's declaration, script, voice or picture sources; adopting any
other engine release.

## Decisions

1. **`NOTICE` states the adopted engine and its placer.** `filmkit 0.49.1` becomes `filmkit 0.53.0`,
   and a line names `@lume/kiwi` 0.4.4 (MIT), which `package.json` holds and the declared scenes place
   with.
2. **The narration is recorded again from the landed takes.** `filmkit narrate --edition all` reuses
   every take whose request digest matches (script, cast, pronunciation and reference are unchanged),
   so no speech is synthesised; the run restates the narration record under 0.53.0.
3. **The picture gates run on the final declaration under the constraint solver.** `FILMKIT_PLACER=kiwi`,
   as the trial's passing run (ticket 93209) did.

## Risks / Trade-offs

- A narration run that synthesises instead of reusing takes would change audio bytes; the run's output
  is checked for reuse before the picture gates run.
