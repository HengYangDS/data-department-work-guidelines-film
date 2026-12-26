## Why

The Change `declare-the-boundaries-chapter` pinned filmkit v0.53.0 in `pyproject.toml` and `uv.lock` and
passed the film's own checks, but the engine's `check` node on the pinned engine refuses the film:
`NOTICE:37` still names filmkit 0.49.1 where the lock holds 0.53.0, and the build's other stages
(`narrate`, `select`, `assemble`, the picture stages) record the engine version 0.52.1 of the trial's
path pin, so the engine calls them stale until they run under 0.53.0.

## What Changes

- `NOTICE` names filmkit 0.53.0 and adds `@lume/kiwi` 0.4.4, the constraint solver the declared scenes
  place with, which the film's npm manifest now holds.
- The film's build stages run again under filmkit 0.53.0: `compose-picture`, `check`, `narrate`
  (reusing the landed takes of both editions, no new synthesis), then the picture gates
  `check-picture:zh` and `check-picture:en` with `FILMKIT_PLACER=kiwi`.
- No source, script, voice or declaration changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

`NOTICE`; the local build records under `build/evidence/` of the lane. A film that pins v0.53.0 states
it in `NOTICE` and rebuilds its stages on it.
