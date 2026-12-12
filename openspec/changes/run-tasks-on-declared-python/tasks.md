Every command named here is light, except the repository's check, which runs as the child of a host
ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host rules.
No task changes a film source, script, cast, manifest, picture, test, gate or CI file.

## 1. The tasks and the pin

- [x] 1.1 Drop `--python 3.12` from the `bootstrap`, `check:dependencies` and `check` commands of
      `.config/mise/config.toml`, set `python = "3.14.11"` under `[tools]`, rewrite the pin's comment
      to say the line is the one `requires-python` declares, and write `.config/mise/mise.lock`
      again with `mise lock python` (design decisions 1, 2 and 3). Done when
      `git grep -n -I -- "--python 3.12" -- .config` prints nothing, `mise install --locked` passes,
      `mise run bootstrap` passes, and `mise run check:dependencies` reports no finding; that task's
      own lock step is the offline check that the lock matches the declaration. `uv.lock` stays as
      `dev` holds it (decision 4).
- [x] 1.2 Show the same commands in `README.md` and `CONTRIBUTING.md` without the flag (design
      decision 5). Done when `git grep -n -I -- "--python 3.12"` prints nothing outside
      `openspec/changes/archive/`.
- [x] 1.3 Record the repair under `Fixed` in the Changelog's `Unreleased` section. Done when
      `npm run format:markdown:check` passes.

## 2. Check

- [x] 2.1 Run the repository's check, `mise run check`, on the lane's head as the child of one host
      ticket. Done when it passes, and the count of tests is recorded here. On `06f546d` it passed:
      `node --test tests/picture/` 22 passed and 7 skipped of 29, `prettier --check` clean, and
      `pytest -q tests` 16 passed. The test of the film-bound sources,
      `test_the_film_bound_sources_hold_the_bytes_the_release_records`, is in that 16; it fails only
      if a script changed, and this Change changes none.
