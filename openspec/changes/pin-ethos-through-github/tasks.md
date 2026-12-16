# Tasks

## 1. Pin

- [x] 1.1 Add `locked_verify_provenance = true` under `[settings]` and replace the
      `[tools."http:ethos"]` table and its platform sub-table in `.config/mise/config.toml` with
      `"github:HengYangDS/ethos" = "0.2.0-beta.15"` under a comment that names the release. Done when
      no `http:ethos` text remains in the configuration and the replaced rows' three digests equal
      the release's published `SHA256SUMS` rows.
      No `http:ethos` text remains; the lock's digests (`a3d4ab95…`, `265bceef…`, `e6a50000…`) equal
      the rows the table held.
- [x] 1.2 Regenerate the lock with a full `mise lock`. Done when each ETHOS entry names that
      platform's archive and carries `provenance = "github-attestations"`, every other entry keeps
      its version and checksum, and each declared platform has an entry.
      `mise lock` wrote the five declared platforms, the two musl ones against the glibc archives
      as the table had mapped them, each with `provenance = "github-attestations"`, and pruned
      `http:ethos`; every other entry is unchanged and `mise lock --check` exits 0.
- [x] 1.3 Install the locked supply and read the console. Done when `mise install --locked` passes,
      the installed console prints `0.2.0-beta.15`, and whether the install needed a token is
      recorded.
      `mise install --locked` passes; a forced reinstall with no `GH_TOKEN` or `GITHUB_TOKEN` in the
      environment logged "GitHub artifact attestations verified", and the console prints
      `0.2.0-beta.15` (0.2.0b15; `9eab17bf2367`) from `installs/github-heng-yang-ds-ethos/`.

## 2. Record and check

- [x] 2.1 Record under `Changed` in the Changelog's `Unreleased` section that the selection is the
      bare GitHub pin with `locked_verify_provenance`, the table form that adoption now reports as a
      conflict, and what the install verified. Done when `npm run format:markdown:check` passes.
      The entry is under `Changed`; the check's Prettier reported "All matched files use Prettier
      code style!" on `CHANGELOG.md` and `openspec/changes/*/*.md`.
- [x] 2.2 Run the repository's check on the lane head. Done when `mise run check` passes.
      `mise run check` on `46852a5` under host ticket `pin-ethos-through-github-check` exited 0 at
      22:11 (+08:00): dependency check clean, `npm test` 44 tests (37 pass, 7 skip), the Markdown
      check clean, pytest 15 passed. Log `build/evidence/pin-ethos-through-github/log-check-1.txt`.

## Workflow follow-up

- Archive this Change and prove the archived head once.
- Publish the proposal for review, land, publish `dev` and `main`, read the hosted job back; then
  retire the lane.
- Tell the 工具供应链 session that this repository has moved, so the host's `http-ethos`
  installation can be removed once the last adopter has moved.
