## Context

See [proposal.md](proposal.md). `VERSION` holds `2.0.0`; the engine reads it through
`packaging.film_version()`. The README is the film's own document and stays so; the version has
one owner.

## Goals / Non-Goals

**Goals:**

- The README states the current version nowhere; `VERSION` is its only place.
- The Changelog's link references cover `2.0.0` and point `[Unreleased]` from it.
- The README's review figures match the published 2.0.0 release record.

**Non-Goals:**

- Adopting the `filmkit` release that writes the Changelog link reference itself.
- Changing `VERSION`, any released Changelog section's text, or any film artifact.

## Decisions

### 1. Name the current editions by the release that publishes films

`README.md` line 13 becomes: "The current films are those of the latest release that publishes
films, and its page carries the 1080p captioned film of each; the pages of `v1.3.1`, `v1.3.0`,
`v1.2.0` and `v1.0.0` keep their records only." The wording follows `ethos-film`'s
`README.md:11`. The earlier versions stay named because they are records of past releases, not
the current version. A build-only release publishes no films of its own, so the latest release
that publishes films is the current edition's.

Alternative considered: name no version at all and say "the current release". Rejected because
the sentence distinguishes the page that carries films from the pages that keep records only,
and "the latest release that publishes films" states that distinction without naming a version.

### 2. Download the release of the checked-out source

`README.md` line 54 becomes
`gh release download "v$(cat VERSION)" --repo HengYangDS/data-department-work-guidelines-film --dir build/artifacts/release`.
The section compares a rebuild of the checked-out source with the release made from it: `filmkit
verify --release` reads the tree's `content/release.json`, which binds the published edition's
bytes. `gh release download` without a tag takes the latest release, which may be a build-only
release that publishes no films, and requires `--pattern`; it can also download assets of a
release other than the checked-out `VERSION`. `v$(cat VERSION)` names the release of the
checked-out source and keeps `VERSION` the single owner of the version.

Alternative considered: `gh release download --pattern ...` with no tag. Rejected because "latest"
is not the checked-out source when a later build-only release exists, and the pattern would have
to enumerate the assets a second time.

### 3. Write the Changelog links in the engine's compare form

`[2.0.0]` takes
`https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v1.3.1...v2.0.0`
and `[Unreleased]` takes
`https://github.com/HengYangDS/data-department-work-guidelines-film/compare/v2.0.0...HEAD`.
The engine's `delivery/changelog.py` writes `compare/v{latest}...v{version}` for a version that
follows another and the tag page only for the first, so this is the form the next release will
write and the existing tag-page links stay as history. No released section's text changes.

### 4. Correct the review figures to the published record

`content/release.json` hashes the round-6 review records, whose overall scores are 96.3 (Chinese)
and 98.7 (English), with every Chinese dimension at 95 or above and no material finding in either
edition; English narration performance is 96. The README carried round 2's 96.9 and 98.5 and a
note that English narration performance stood at 94, which the later rounds superseded. The
paragraph states the published figures and drops the stale clause.

## Risks / Trade-offs

- A reader looking for the version in the README finds `VERSION` or the release page instead. The
  tag is still named by the release page and by `v$(cat VERSION)` in the download command.

## Migration Plan

One commit on the lane's branch changes `README.md` and `CHANGELOG.md`. Nothing reads either at
build time, so no step needs a rebind; `git revert` undoes it.

## Open Questions

None.
