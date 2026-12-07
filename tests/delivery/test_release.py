"""This film's release manifest and the film-bound sources it records.

`filmkit release` writes the manifest after the edition's review. A tree that has not been
released yet has none, and these tests stand until it is written: the edition's own record is
written there, and this Change writes none.
"""

import tomllib

import filmkit.delivery.reproduction as reproduction
import filmkit.repository as repository
import pytest

# The format policy whose immutable carriers no formatter rewrites.
FORMAT_POLICY = ".config/checks/format-selection/policy.toml"

UNRELEASED = pytest.mark.skipif(
    not (repository.ROOT / reproduction.MANIFEST).is_file(),
    reason=f"{reproduction.MANIFEST} is written by `filmkit release` after the edition's review",
)


@UNRELEASED
def test_the_film_bound_sources_hold_the_bytes_the_release_records():
    assert reproduction.changed_sources(reproduction.load()) == []


@UNRELEASED
def test_the_release_records_each_source_the_format_policy_keeps_from_formatters():
    policy = tomllib.loads((repository.ROOT / FORMAT_POLICY).read_text())
    carriers = {
        path
        for increment in policy["ownership"]
        if increment["format_owner"] == "immutable-carrier"
        for path in increment["paths"]
    }
    assert carriers == set(reproduction.load().sources)
