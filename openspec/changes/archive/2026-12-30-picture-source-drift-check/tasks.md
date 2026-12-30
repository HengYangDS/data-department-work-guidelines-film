## 1. The check

- [x] 1.1 Add the reachability test to `tests/delivery/test_release.py`; done when it fails naming `picture/film/wording.js` as reached but unlisted.
- [x] 1.2 Add `picture/film/wording.js` to `content/film.toml [release] sources` and `.config/checks/format-selection/policy.toml`; done when the delivery tests pass.
- [x] 1.3 Inject both drifts in a throwaway copy (a listed module no import reaches; a reached module unlisted) and confirm the test refuses each by name.
- [x] 1.4 Run the repository's format check, ESLint, `mise run check` and the proof on the lane head.
