"""This film's film-bound sources, which the format policy keeps from every formatter.

The declaration's `[release] sources` names them once, and the format policy names them again
for the formatter; this test holds the two equal. The comparison with the release record is
`filmkit verify --release`'s alone, through the gate `film-reproduction`, which refuses a
film-bound source that differs from the record before comparing any layer (Decision 11; the
ETHOS film's design decision 17 of its December edition).
"""

import tomllib

import filmkit.api as api
import filmkit.repository as repository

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
