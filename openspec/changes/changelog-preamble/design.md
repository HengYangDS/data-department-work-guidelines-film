# Design

## Context

ETHOS declares one changelog preamble sentence in its repository paradigm and reports
`changelog-preamble` when a governed changelog's opening does not carry it, or links a versioned
Keep a Changelog or Semantic Versioning page. The obligation reports and does not block: the
accepted requirement in `repository-paradigm` keeps a changelog report-only, and rewording one is
the repository's own act. See `proposal.md` for why, and
`openspec/specs/repository-paradigm/spec.md`, "A changelog preamble links no versioned format page",
for the obligation.

## Goals / Non-Goals

**Goals:**

- The preamble carries the sentence ETHOS declares, so the report names no `changelog-preamble` gap.
- The preamble keeps this repository's own opening sentence, which the requirement allows.
- The file's released entries keep their bytes.

**Non-Goals:**

- Changing the format version the repository follows. The paradigm owns it.
- Changing the entry grammar, the release lane's reading of the file, or any film artifact.
- Touching any other governed repository's preamble.

## Decisions

### 1. Replace the versioned sentence and keep the local one

The preamble holds two sentences: the repository's own "All notable changes to the DDWG
introduction films and their build are recorded here.", then the convention sentence. The
requirement keeps local sentences around the declared one, so only the second changes its words.

Alternative considered: replace the whole paragraph with the declared sentence alone. Rejected
because it drops the repository's statement of what the file records, which the requirement keeps.

### 2. Take the version out of both links

The preamble links `https://keepachangelog.com/` and `https://semver.org/`, without a version. A
reader who needs the format version follows either link to the page that states it.

Alternative considered: keep `keepachangelog.com/en/2.0.0/` and drop only the SemVer version.
Rejected because the check refuses either versioned site, and because a preamble that names one
convention's version and not the other reads as an omission.

### 3. Leave released entries as written

`preamble_errors` reads the opening alone. Released entries that record a format switch are history
and stay as written, as the requirement states.

## Risks / Trade-offs

- A wrong word in the sentence keeps the gap → the check reports it, and `ethos status --root .`
  names the sentence ETHOS declares, so the next edit reads it from there.
- A reader loses the exact format version from the file → the links lead to the pages that state it,
  and the paradigm holds the version the repository follows.

## Migration Plan

One commit on the lane's branch changes `CHANGELOG.md`. Nothing reads the version from the preamble
at build time, so no step needs a rebind or a rollback beyond `git revert`.

## Open Questions

None.
