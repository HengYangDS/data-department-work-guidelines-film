## Context

C-48 moves every governed repository's pinned third-party supply to its latest stable release,
respecting the 24-hour release age (R-1). ddwg-film's `uv.lock` and its Vale pin are behind
releases older than 24 hours; its npm lock and manifest already agree.

## Goals / Non-Goals

Goals: refresh uv with `uv lock --upgrade` and move the Vale pin with `mise lock`. Non-goals:
changing other tool pins, the ETHOS pin, source code or the npm lock.

## Decisions

- Refresh each source through its own native tool under the repository's configuration, so the
  declared release-age setting is applied by the tool itself.

## Risks / Trade-offs

None material: patch bumps of a YAML parser, a typing helper and a prose linter.
