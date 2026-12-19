## Context

See [proposal.md](proposal.md). Since `rebind-ethos-beta-10` (14 November 2026) the film has
published to two forges: GitLab as the organization's peer, whose pipeline ran on the macOS guest's
runners, and GitHub as the public peer, whose job runs on the hosted `macos-latest`. ETHOS projects
both pipelines from one CI declaration (`.config/ci/verification.toml` with
`.config/ci/pipeline.cue`) under the projection policy `.config/checks/ci-projection/policy.toml`;
`.config/ci/runners.toml` declares each forge's runner prerequisites, and `.ethos/release.toml`
names both peers. The engine made the same move in filmkit's Change `keep-github-alone` on
16 December 2026, and this Change follows its decisions.

## Goals / Non-Goals

**Goals:**

- The tree declares one publication peer, GitHub, one CI projection and one runner; task 3.1 states
  the exact set of tracked files that still name GitLab.

**Non-Goals:**

- Everything the proposal places out of scope.

## Decisions

1. **Remove the GitLab peer rather than keep it and skip it.** The alternative is to keep the peer
   and name `--peer github` on every publication. That leaves a declaration with no project behind
   it and a flag every publisher must remember, and a peer kept as history would be a second record
   of what Git and the forges already keep. The `github` peer keeps its role
   `independent_distribution`, its capabilities and its CI surface.
2. **Remove the GitLab projection, its inputs and its runner together.** The projection policy's
   `gitlab` entry, the CI declaration's `supply.checks.gitlab`, `[gitlab.variables]` and
   `[gitlab.runners.macos]`, and the `gitlab` runner in `runners.toml` exist only to generate and
   run `.gitlab-ci.yml`; any of them kept would be an input with no consumer. `.gitlab-ci.yml` is
   deleted with them, and `ethos lane project` then regenerates GitHub's file alone. The comment
   above `[github]` keeps the owner's decision of 25 November 2026 on Apple-silicon macOS and adds
   the two decisions of December, in the words filmkit's declaration uses.
3. **No spec delta.** `film-publication`'s "published on a forge" holds for GitHub alone, and no
   other requirement concerns a forge. The alternative, a requirement that lists the one peer, would
   repeat what `release.toml`, the policy, `runners.toml` and `[supply.checks]` already state as
   closed sets, a second owner of the same fact.

## Risks / Trade-offs

- [GitHub's hosted job becomes the only CI] → The GitLab pipeline ran the same full proof a second
  time, not a different check. The local full proof under a host ticket stays the acceptance before
  landing, and GitHub's job still runs it on every push of `dev`, `main` and the tags.
- [A later decision brings GitLab back] → Git holds the exact declarations in the parent of this
  Change's build commit, and reverting that commit restores them. `ethos publish` would then refuse
  until a GitLab project and the `gitlab` remote exist again (decision 1).

## Migration Plan

One build commit removes the peer, the projection, its inputs, the runner and `.gitlab-ci.yml`; a
docs commit records the change in `CHANGELOG.md`. After landing, `dev` and `main` are published to
GitHub, which is now the only declared peer. Nothing outside the tree needs a step.

## Open Questions

None.
