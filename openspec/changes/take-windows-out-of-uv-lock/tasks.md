Every command named here is light, except the repository's check, which runs as the child of a host
ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host rules.
No task changes a film source, script, cast, manifest, picture, test, gate or CI file. The evidence
named here is in `build/evidence/take-windows-out-of-uv-lock/` of the lane.

## 1. Supply

- [x] 1.1 Declare `environments = ["sys_platform != 'win32'"]` under `[tool.uv]` of
      `pyproject.toml`, write `uv.lock` again with `mise exec --locked -- uv lock --offline`, and
      remove the commented example from `openspec/config.yaml` (design decisions 1, 2 and 4). Done
      when `git grep -n -E "win32\.whl|win_amd64\.whl|win_arm64\.whl|sys_platform == 'win32'" -- uv.lock`
      and `git grep -n Windows -- openspec/config.yaml` print nothing, the comparison of the two
      locks finds no package at another version, and `mise run check:dependencies` passes. Both
      print nothing: the lock lost 139 Windows wheels, three markers and `colorama` 0.4.6, and no
      package moved (`lock-comparison.txt`); the dependency check, refused with the declaration on
      the base lock, passes on the new one.
- [x] 1.2 Record the removal under `Removed` in the Changelog's `Unreleased` section (design decision
      5). Done when `npm run format:markdown:check` passes. The Markdown check passes.

## 2. Check

- [x] 2.1 Run the repository's check, `mise run check`, on the lane's head once the supply step has
      landed, as the child of one host ticket. Done when it passes, and the count of tests is
      recorded here. Passed on `9a8f313`: 30 Node tests and 16 Python tests.
