# Tasks

Every command here is light. No task changes a film source, build, test, gate or CI file.

## 1. README

- [x] 1.1 Reword the current-editions sentence in `README.md` so it names no current version and
      says the current films are those of the latest release that publishes films (design
      decision 1). Done when the sentence names no `v2.0.0` and keeps the earlier releases as
      records. The sentence reads "The current films are those of the latest release that
      publishes films, and its page carries the 1080p captioned film of each; the pages of
      `v1.3.1`, `v1.3.0`, `v1.2.0` and `v1.0.0` keep their records only."
- [x] 1.2 Change the download command under "Comparing a rebuild with the published films" to
      `gh release download "v$(cat VERSION)" --repo HengYangDS/data-department-work-guidelines-film --dir build/artifacts/release`
      (design decision 2). Done when `README.md` names no current version outside the historical
      records. `grep -n '2\.0\.0' README.md` returns nothing.
- [x] 1.3 State the published 2.0.0 review record's figures in the review paragraph: Chinese 96.3,
      English 98.7, every Chinese dimension at 95 or above, no material finding in either edition,
      and drop the stale English narration performance 94 clause (design decision 4). Done when
      the paragraph matches `content/release.json`'s review records. The record's asset hashes
      match the round-6 records in `build/artifacts/release-2.0.0/` (overall 96.3 and 98.7,
      `material: []`, English `narration_performance` 96).

## 2. Changelog

- [x] 2.1 Add the `[2.0.0]:` compare link and point `[Unreleased]:` at `compare/v2.0.0...HEAD`
      (design decision 3). Done when `git diff -- CHANGELOG.md` changes only the link-reference
      block, and every link matches the form `filmkit release` writes. The diff changes only the
      link-reference block at the file's end; `npm run format:markdown:check` passes.

## 3. Check

- [x] 3.1 Run the repository's check `mise run check` on the lane head. Done when it passes and the
      Markdown format check is clean. Passed on `6df83db` under a host ticket at 11:57 (+08:00):
      dependency check clean, `npm test` 44 tests (37 pass, 7 skip), the Markdown check clean,
      pytest 15 passed. Log `build/evidence/state-the-version-once/log-check-2.txt`.
