## Context

See [proposal.md](proposal.md). Since `rebind-ethos-beta-10` (14 November 2026) the film has
published to two forges: GitLab as the organization's peer, whose pipeline ran on the macOS guest's
project-locked runners, and GitHub as the public peer, whose job runs on the hosted
`macos-latest`. ETHOS projects both pipelines from one CI declaration
(`.config/ci/verification.toml` with `.config/ci/pipeline.cue`) under the projection policy
`.config/checks/ci-projection/policy.toml`; `.config/ci/runners.toml` declares each forge's runner
prerequisites, and `.ethos/release.toml` names both peers. The engine made the same move in
filmkit's Change `keep-github-alone` on 16 December 2026, and this Change follows its decisions.

## Goals / Non-Goals

**Goals:**

- The tree declares one publication peer, GitHub, one CI projection and one runner, and no tracked
  file outside the history names GitLab as a place the film runs or publishes.

**Non-Goals:**

- Rewriting history: released Changelog sections and archived Changes keep their GitLab text.
- Removing anything outside the tree. The film's GitLab project and the checkout's `gitlab` remote
  are already gone; the CI guest's runners belong to their host owner.

## Decisions

1. **Remove the GitLab peer rather than mark it inactive.** ETHOS reads every declared peer as a
   place to publish, and a peer whose project is gone refuses every publication that does not skip
   it by name. A peer kept as history would be a second record of what Git and the forges already
   keep. The `github` peer keeps its role `independent_distribution`, its capabilities and its CI
   surface.
2. **Remove the GitLab projection, its inputs and its runner together.** The projection policy's
   `gitlab` entry, the CI declaration's `supply.checks.gitlab`, `[gitlab.variables]` and
   `[gitlab.runners.macos]`, and the `gitlab` runner in `runners.toml` exist only to generate and
   run `.gitlab-ci.yml`; any of them kept would be an input with no consumer. `.gitlab-ci.yml` is
   deleted with them, and `ethos lane project` then regenerates GitHub's file alone. The comment
   above `[github]` keeps the owner's decision of 25 November 2026 on Apple-silicon macOS and adds
   this one, in the words filmkit's declaration uses.
3. **No spec delta.** The four specs state the films, their reproduction and their publication as
   release assets; none names a forge, a CI job or a peer. Each remaining declaration is itself the
   closed set: `release.toml` lists one peer, the policy one projection, `runners.toml` one runner
   and `[supply.checks]` one forge. A requirement added only to repeat that list would be a second
   owner of the same fact.

## Risks / Trade-offs

- [GitHub's hosted job becomes the only CI] → The GitLab pipeline ran the same full proof a second
  time, not a different check. The local full proof under a host ticket stays the acceptance before
  landing, and GitHub's job still runs it on every push of `dev`, `main` and the tags.
- [A later decision brings GitLab back] → The archived `rebind-ethos-beta-10` and this Change hold
  the exact declarations to restore; a new Change would add the peer and the projection again.

## Migration Plan

One build commit removes the peer, the projection, its inputs, the runner and `.gitlab-ci.yml`; a
docs commit records the change in `CHANGELOG.md`. After landing, `dev` and `main` are published to
GitHub, which is now the only declared peer. Nothing outside the tree needs a step. `git revert`
of the two commits restores the GitLab target in the tree; it would publish nowhere until a GitLab
project and remote exist again.

## Open Questions

None.
