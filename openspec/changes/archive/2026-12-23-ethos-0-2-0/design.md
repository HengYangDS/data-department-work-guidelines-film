# Design

## Context

The pin lives in `.config/mise/config.toml` and its locked entry in `.config/mise/mise.lock`. `mise lock "github:HengYangDS/ethos"` refreshed the entry to 0.2.0 for the five targets and pruned the stale beta.18 entry; no other lock entry changed. The pin bump is independent of the redraw Change and lands on its own lane from dev.

## Goals / Non-Goals

- Goal: ETHOS 0.2.0 pinned on dev with a locked, attested entry and the full proof passing.
- Non-goal: any change to the film's sources, the redraw Change, `.ethos/profile.toml` or the third-party supply.

## Decisions

- **Own lane and Change.** The redraw lane holds uncommitted picture sources; the pin bump does not depend on them and keeps the normal proof and land path.
- **Hook runtime after landing.** The shared hook runtime moves to the 0.2.0 installation runtime and the redraw lane's lease is rebound to it.

## Risks / Trade-offs

- The local install proves only the macOS archive; the push pipeline proves the Linux jobs' install and proof.
- Rolling the pin back is one line in `config.toml` and one `mise lock` run if the new runtime fails a gate.

## Migration Plan

Commit the pin, the lock, the Change and the changelog entry; run the full proof; archive, land on dev, push and retire the lane.

## Open Questions

None.
