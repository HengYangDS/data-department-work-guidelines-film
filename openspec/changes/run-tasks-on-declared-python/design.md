## Context

See [proposal.md](proposal.md). A repository that declares Python 3.14 in `pyproject.toml` and passes
`--python 3.12` to uv selects two interpreters, and uv refuses rather than obeying the flag over the
declaration. `4e80060` moved the declaration and the lock together and left the commands behind.

Three carriers name the interpreter:

- `.config/mise/config.toml`: the `bootstrap`, `check:dependencies` and `check` tasks pass
  `--python 3.12` to `uv sync`, `uv lock`, `uv run` and `uv pip check`; `[tools]` pins
  `python = "3.12.16"` with the comment "Python stays on the 3.12 line that production selects";
  `check:dependencies` also runs `uv lock --python 3.12 --check`.
- `.config/mise/mise.lock`: generated from the pin, holding 3.12.16's platform rows.
- `README.md` (four commands) and `CONTRIBUTING.md` (three), which show `uv run --python 3.12 …`.

The film's two CI workflows reach none of them by name: each runs `mise install --locked` and
`mise run bootstrap`, so they inherit whatever the tasks select.

## Goals / Non-Goals

**Goals:**

- Every command the repository runs uses the interpreter `requires-python` declares, and nothing in
  the tracked tree names 3.12 as the line it runs on.
- `mise run bootstrap` and `mise run check` pass on `dev`'s own tree, before any Change content is
  built.

**Non-Goals:**

- Moving the filmkit pin, any package version or the Python declaration itself.
- Changing a source, test, gate or CI file, an edition, a tag or a release.
- Repairing the film-bound-source record test, which this Change does not touch and which a
  filmkit 0.46.0 adoption would make fail; that stays with the adoption.

## Decisions

1. **The pin sets the interpreter; the commands name none.** Options: (a) keep `--python 3.12` and
   lower `requires-python`; (b) drop the flag from every command and pin `python = "3.14.11"`.
   Chosen: (b). filmkit `v0.45.0`, which the lock pins, itself declares `>=3.14,<3.15`, so (a) would
   move the engine back as well; the declaration and the flag describe one fact, and the declaration
   already owns it. uv therefore selects the pinned interpreter, and `uv lock --check` refuses a lock
   that does not match the declaration.
2. **3.14.11, the patch the toolchain resolves.** `mise ls python` resolves the 3.14 line to 3.14.11
   on this host, and `mise lock` writes its platform rows and checksums from the codeload URLs the
   lock already uses for 3.12.16. The pin is `python = "3.14.11"`, exact, as the 3.12.16 pin was.
3. **The comment states the relation, not a policy.** The old comment said Python stays on 3.12
   "that production selects", which the declaration contradicted. The new one says the line is the
   one `requires-python` declares, so a later reader finds the fact where they read the pin.
4. **`uv.lock` is untouched.** The lock was solved for `==3.14.*` by `4e80060`, so the interpreter
   change needs no new solve; `uv lock --check --offline` confirms it, and the Change moves no
   package.
5. **The documents show the commands a person runs.** `uv run --python 3.12 --frozen --offline` becomes
   `uv run --frozen --offline` in all seven places, so a copy from the README runs as written.

## Risks / Trade-offs

- [A task needs 3.12 for some other reason] → Nothing does: the only Python consumer is the frozen
  environment the lock solves for 3.14, and `mise run check` passes on it.
- [The host lacks 3.14.11] → `mise install --locked` fetches it from the lock's pinned URL with its
  checksum, as it does for 3.12.16 today.
- [A reader copies a command from another repository that pins 3.12] → Out of this Change's scope;
  each repository states its own line.

## Migration Plan

Land the task and document changes with the Changelog entry, run the repository's check, and land on
`dev`; `main` follows as its mirror. To roll back, restore the flag and the 3.12.16 pin together with
the declaration, in a new Change.
