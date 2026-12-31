## Why

The owner asked on 2026-12-25 and again on 2026-12-30 that every governed repository's pinned
third-party supply move to its latest stable release (C-48). ddwg-film is behind on two
sources: two `uv.lock` packages and the pinned Vale tool (3.33.1 → 3.33.2). Its npm lock already
matches the declared versions; only the main checkout's `node_modules` was stale.

## What Changes

- `uv.lock`: refresh to the latest admitted releases (annotated-types 0.8.0 → 0.9.0,
  pyyaml 6.0.4 → 6.0.5).
- `.config/mise/config.toml` and `.config/mise/mise.lock`: Vale 3.33.1 → 3.33.2.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

`uv.lock`, `.config/mise/config.toml` and `.config/mise/mise.lock` only. No source code change.
