# Tasks

The full proof is a precondition of landing, not a task here; it runs on the archived head under
its own host ticket.

## 1. One publication peer and one projection

- [ ] 1.1 Remove the `gitlab` peer from `.ethos/release.toml` (design decision 1). Done when the
      file lists the `github` peer alone and `ethos status --root .` reports no required gap.
- [ ] 1.2 Remove the `gitlab` projection from `.config/checks/ci-projection/policy.toml`, the
      `gitlab` runner from `.config/ci/runners.toml`, and `supply.checks.gitlab`,
      `[gitlab.variables]` and `[gitlab.runners.macos]` from `.config/ci/verification.toml`,
      rewrite the comment above `[github]` for one forge, and delete `.gitlab-ci.yml` (design
      decision 2). Done when each of the three declarations lists GitHub alone, the comment names
      GitHub as the one forge, and `.gitlab-ci.yml` is deleted.
- [ ] 1.3 Regenerate the projections with `ethos lane project`. Done when it writes exactly
      `.github/workflows/ci.yml`, byte for byte unchanged.

## 2. Changelog

- [ ] 2.1 Record the change under `[Unreleased]` in `CHANGELOG.md` in a `### Removed` section.
      Done when `git diff e7827a4 -- CHANGELOG.md` adds only that section and the Markdown format
      check passes.

## 3. Acceptance

- [ ] 3.1 Run `git grep -il gitlab` on the lane head. Done when it lists exactly `CHANGELOG.md`,
      the archived Changes and this Change's own files.
- [ ] 3.2 Run the repository's check `mise run check` on the lane head under a host ticket. Done
      when it passes.
