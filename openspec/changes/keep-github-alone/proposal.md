## Why

On 16 December 2026 the repository owner decided that the engine and the three films keep GitHub
alone, as filmkit's Change `keep-github-alone` records, and on 19 December 2026 the owner confirmed
for this repository that its GitLab publication peer is deleted. This replaces, for this
repository, the decision of 4 November 2026 that the films are also published on GitLab, which the
owner restated for this film on 14 November 2026. Read on 19 December 2026, the film's GitLab
project no longer exists: GitLab answers 404 for it by path and by its project id, and the checkout
has only the `github` remote. `.ethos/release.toml` still declares a `gitlab` publication peer, the
CI declaration still projects a GitLab pipeline, and the runner prerequisites still name a GitLab
runner. ETHOS reads every declared peer as a place to publish, so `ethos publish` refuses unless it
is told to skip that peer, and the tree carries a CI file that no forge runs.

## What Changes

- **GitHub is the film's one publication peer.** `.ethos/release.toml` declares the `github` peer
  alone, with its role and CI surface unchanged; `ethos publish` sends branches and tags there.
- **One CI projection.** The projection policy declares GitHub's projection alone, the CI
  declaration keeps GitHub's supply check and runner label, and the runner prerequisites declare
  GitHub's runner alone. `.gitlab-ci.yml` is deleted with the GitLab projection, its supply check,
  variables and runner tags.
- **The Changelog records the change** under `[Unreleased]`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No spec of this repository names a particular forge, CI job or publication peer, so
`.openspec.yaml` sets `skip_specs: true`. `.ethos/release.toml`, the projection policy and the
runner prerequisites are the declarations that name the one peer.

## Impact

- `.ethos/release.toml`, `.config/checks/ci-projection/policy.toml`, `.config/ci/runners.toml`,
  `.config/ci/verification.toml`, `.gitlab-ci.yml` (deleted) and `CHANGELOG.md`.
- No film source, script, cast, picture, narration, test, gate or delivered byte changes. GitHub's
  CI file `.github/workflows/ci.yml` is regenerated and stays byte for byte as it is.

Out of scope: released Changelog sections and archived Changes, which keep GitLab as history; the
guidelines repository's own GitLab project; the CI guest's runners, accounts and services, which
their host owner handles; and the lane `work/20261215-settle-scene-01s-five-findings`, which is
another holder's work.
