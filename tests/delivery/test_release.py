"""This film's film-bound sources, which the format policy keeps from every formatter.

The declaration's `[release] sources` names them once, and the format policy names them again
for the formatter; this test holds the two equal. The comparison with the release record is
`filmkit verify --release`'s alone, through the gate `film-reproduction`, which refuses a
film-bound source that differs from the record before comparing any layer (Decision 11; the
ETHOS film's design decision 17 of its December edition).
"""

import re
import tomllib
from pathlib import Path

import filmkit.api as api
import filmkit.repository as repository
from filmkit.picture import composition

# The format policy whose immutable carriers no formatter rewrites.
FORMAT_POLICY = ".config/checks/format-selection/policy.toml"


def test_the_release_records_each_source_the_format_policy_keeps_from_formatters():
    policy = tomllib.loads((api.ROOT / FORMAT_POLICY).read_text())
    carriers = {
        path
        for increment in policy["ownership"]
        if increment["format_owner"] == "immutable-carrier"
        for path in increment["paths"]
    }
    # The record itself is kept from formatters and verified by `film-checks`, but it is no
    # source of the build: it cannot hold its own digest, so it stands beside the sources.
    assert carriers - {repository.RELEASE_RECORD} == set(api.film().release.sources)


PICTURE = "picture/film/"
# Static `import`/`export ... from`, a bare `import "..."` and a dynamic `import("...")`.
IMPORT = re.compile(
    r"""(?:\bimport|\bexport)\s+(?:[^'";]*?\bfrom\s*)?["']([^"']+)["']|\bimport\s*\(\s*["']([^"']+)["']\s*\)"""
)


def reached_picture_modules(entry: str, walk: tuple[str, ...]) -> set[str]:
    """The `picture/film/**/*.js` modules reachable from the entry through relative imports, or the
    first relative specifier that leaves `picture/film/` or names no file, by name."""
    seen: set[str] = set()
    todo = [entry]
    while todo:
        module = todo.pop()
        if module in seen:
            continue
        seen.add(module)
        for match in IMPORT.finditer(PICTURE_SOURCE[module]):
            specifier = next(group for group in match.groups() if group)
            if not specifier.startswith("."):
                continue
            target = (api.ROOT.resolve() / Path(module).parent / specifier).resolve()
            target = target.with_suffix(".js") if target.suffix != ".js" else target
            path = target.relative_to(api.ROOT.resolve()).as_posix()
            assert path.startswith(PICTURE) and path in walk, f"{module} imports {specifier}"
            todo.append(path)
    return seen


def picture_sources(root: Path) -> dict[str, str]:
    return {
        path.relative_to(root).as_posix(): path.read_text(encoding="utf-8")
        for path in (root / PICTURE).rglob("*.js")
    }


PICTURE_SOURCE = picture_sources(api.ROOT)


def test_the_picture_modules_the_release_lists_are_exactly_the_ones_the_composition_reaches():
    listed = {
        path
        for path in api.film().release.sources
        if path.startswith(PICTURE) and path.endswith(".js")
    }
    reached = reached_picture_modules(composition.ENTRY, tuple(PICTURE_SOURCE))
    assert reached == listed, {
        "listed but no import reaches": sorted(listed - reached),
        "reached but not listed": sorted(reached - listed),
    }
