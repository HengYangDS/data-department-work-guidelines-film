## 1. Declaration, pin and the tasks' Python

- [ ] 1.1 Pin filmkit `v0.46.0` in `pyproject.toml` and regenerate `uv.lock`. Done when
      `uv.lock` names `filmkit v0.46.0` and `uv lock --check --offline` passes.
- [ ] 1.2 Run the repository's tasks on the Python that `requires-python` declares: drop
      `--python 3.12` from `.config/mise/config.toml`, pin `python = "3.14.11"` there and in
      `.config/mise/mise.lock`, and drop the flag from the commands in `README.md` and
      `CONTRIBUTING.md`. Done when `mise run bootstrap` passes and `mise run check:dependencies`
      reports no finding.
- [ ] 1.3 Set `VERSION` to `2.0.1`; declare `release.date` `2026-12-12` in
      `content/zh/film-script.json` and `content/en/film-script.json`; open a 2.0.1 section in
      `CHANGELOG.md`. Done when both scripts parse with that date and `filmkit check` reports no
      finding.
- [ ] 1.4 State the declaration and the packaging labels the comparison excludes in the
      `film-engine` and `film-reproduction` deltas. Done when
      `openspec validate adopt-filmkit-0-46-0 --strict` passes.

## 2. Build and compare

- [ ] 2.1 In one host ticket, build both editions and both renditions. Done when the build
      succeeds and every film carries `creation_time` `<release.date>T00:00:00Z` and the matching
      QuickTime CreationDate.
- [ ] 2.2 Compare each rebuilt film with the published 2.0.0 asset of the same name by FFprobe.
      Done when only `creation_time` and `com.apple.quicktime.creationdate` differ, and every
      other tag, stream, chapter and frame count is equal.

## 3. Edition 2.0.1

- [ ] 3.1 Prepare a review round and record it. Done when `filmkit review prepare` names the
      rebuilt films and `filmkit review record` writes a review for every edition whose every
      dimension passes the floor and that holds no refused finding.
- [ ] 3.2 Deliver and release. Done when `filmkit deliver` writes the delivery folder and
      `filmkit release` writes `content/release.json` for 2.0.1 and stages its assets.
- [ ] 3.3 Verify the release. Done when `filmkit verify --release` passes and
      `mise run check` passes, the record test included.
- [ ] 3.4 Tag `v2.0.1`, publish its assets on both forges, and say in its note that the films
      differ from 2.0.0's in the two packaging tags alone.
- [ ] 3.5 Archive this Change and land the lane.
