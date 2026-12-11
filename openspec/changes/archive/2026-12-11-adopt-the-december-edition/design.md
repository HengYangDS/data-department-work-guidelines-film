## Context

See [proposal.md](proposal.md). This repository builds the introduction film at filmkit `v0.22.3`:
30 segments in 8 chapters, exactly 1500 seconds, each edition's content in one tree. The fused
December edition exists in two chapter copies of the repository, narrated and pictured under
filmkit's December lane: `preview-044-ch1-5` holds segments 1 to 13 in five chapters, and
`preview-044-ch6-11` holds segments 14 to 29 in six more, both on `v0.44.1` after the byte
comparison the release record names.

The two copies are halves of one film, and their files say so:

| File                                                     | ch1-5                                                    | ch6-11                                          | What the merge does                                                                                     |
| -------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `review/prompt.md`, `index.html`, `source-manifest.json` | one hash each                                            | the same hash                                   | taken as they stand                                                                                     |
| `zh/readings.json`                                       | `caccd60c…`                                              | `caccd60c…`                                     | taken as it stands                                                                                      |
| `zh/film-script.json`, `en/film-script.json`             | segments 01–13                                           | segments 14–29                                  | `chapters` and `segments` concatenate; every other top-level field is byte-identical between the halves |
| `concepts.toml`                                          | 19 concepts                                              | the same 19 and 4 more                          | ch6-11's file holds every entry                                                                         |
| `en/readings.json`                                       | 78 heteronym keys alone                                  | 125 alone                                       | union; no key holds a different value                                                                   |
| `zh/pronunciation.json`, `en/pronunciation.json`         | half the targets                                         | the other half                                  | union of targets                                                                                        |
| `zh/voice-reference.json`, `en/voice-reference.json`     | one reference identity                                   | the same identity, other `retakes`              | union of retakes                                                                                        |
| `film.toml`                                              | 4 heard records, 8 wrapping exceptions, 1 rate exception | 9 heard, 1 wrapping exception, 1 rate exception | union of each; the rest is identical                                                                    |

`v0.44.1` states a film's parameters differently from `v0.22.3` (`filmkit/film.py` at the tag):
the author, the credits' length, the file prefix, the delivery folder and the entry page stand once
at the film; each edition's script, cast, pronunciation and readings stand in `content/<code>/`;
a script declares no author, language, duration or frame rate, and the loader derives the author,
the 60 fps the engine encodes and each segment's chapter index and title; a `content/<code>/narration.md`
is refused, because the scripts hold the text; a missing `credits_duration` is refused in one line
and never supplied. The assembly gives an edition the runtime its speech and designed pauses make,
rounded up to the next whole second, and lays the fraction the rounding adds in the gaps within
their ranges and the rest in the credits
(`soundtrack/assembly.py::allocate`).

The four previews measure, by `ffprobe`: zh 710.000 s and 991.000 s, en 676.000 s and 932.000 s.
Each half carries its own 3-second credits, which the merged film has once, so the whole is about
1698 seconds in Chinese and 1605 in English — under the 30-minute cap the owner set (C-8).

## Goals / Non-Goals

**Goals:**

- The repository builds the December edition: 29 segments, 11 chapters, both editions, one case
  throughout, the guidelines' `v10.3.0` with its growth page.
- filmkit `v0.44.1` pinned by tag and commit, with the npm packages at the versions the release
  names, so the repository rebuilds the edition the copies prove.
- The declaration states once what the release makes film-level, and the specifications and
  `AGENTS.md` describe what the engine now does.
- Every exception, hearing and reading the two copies carry survives the merge, attributed where a
  merge decided between two of them.

**Non-Goals:**

- The picture work the four preview gates found: the long stills, segment 28's zh and segment 14's
  en off-centre stages, segment 28's thin light, the sync mark on 「本人」 and the title gate.
- The join that cuts thought 25.5's decaying tail, which is an engine Change at filmkit.
- The release, the covers, the delivery and the essentials repository's retirement, which follow
  the edition's review.
- The picture's findings and their tests: the edition's module tree and bundle land (decisions 13
  and 14), but each finding the four previews name, and each picture test that quotes the 1.3.1
  edition's words, belongs to the Change that follows this one.

## Decisions

1. **The edition lands by merging the two copies, not by deriving it again.** Options: (a) write the
   fused film afresh from the approved texts and re-narrate; (b) take the two copies' takes and
   pictures and join them. Chosen: (b). The owner approved the narration's 11 rows on 2026-12-06
   11:15 (D-119), and every heard record binds a take by its audio's SHA-256; re-narrating discards
   both the takes and the hearings, and the pictures time to those takes. (a) buys nothing the
   copies do not already hold.
2. **The merge is a stated rule, not a file-by-file choice.** Identical files are taken as they
   stand; the scripts' `chapters` and `segments` concatenate in the copies' order, which the
   loader checks (a segment must name a chapter the script holds, and the chapter ids of the two
   halves are disjoint); the JSON maps union by key, which the readings and pronunciation make
   safe (no key differs); the lists union, which the heard records, rate exceptions, wrapping
   exceptions and retakes make safe (each names a thought or a line that stands in exactly one
   half). A file that held a conflicting value besides the lists would refuse the merge, and the
   landing would decide which value stands before writing.
3. **The declaration carries what the release makes film-level, and nothing twice.** The merged
   `film.toml` takes the head, `[picture]`, `[player]`, `[pronunciation]`, `[review]`,
   `[narration.flow]`, `[narration.terms]` and `[release]` as the copies hold them — they are
   identical — and states each edition's summary once, its caption terms as the union of the two
   lists, and the exceptions and hearings as the union of items 2's rule. The scripts state no
   author, language, duration or frame rate, and the loader derives them.
4. **Runtime follows the narration** (the owner's replacement of the exact 1500 seconds, D-34),
   rounded up to the whole second by the assembly's own rule, and at most 1800 seconds (C-8).
   The declaration's `credits_and_deliverable_craft` dimension still asks for "a runtime that is a
   whole multiple of five minutes" — a line the exact 1500 seconds made true — and this Change
   replaces it with the edition's own runtime, so the review asks for what the film is. The
   specifications name the rule, and the repository's check measures it.
5. **The narration texts leave the tree.** `v0.44.1` refuses a `content/<code>/narration.md`
   ("the engine keeps no copy of the narration beside its script"), so the edition's text stands in
   `content/<code>/film-script.json` alone. The current edition's two files go with the rest of its
   tree, and its `content/release.json` goes with them: that record belongs to the 1.3.1 edition,
   and `filmkit release` writes the December edition's own record at the same place after its
   review. The release tests (`tests/delivery/test_release.py`) stand only once that record
   exists; they skip with that reason until `filmkit release` writes it.
6. **The source pin moves to the guidelines' `v10.3.0`**, the growth page included (the owner's
   words of 2026-11-23 14:30, D-33), at commit `019e53b92b0657061fe2939d20707535d72d5019`, with
   `content/source-manifest.json` recording the commit and the documents' digests. The concept
   contract is checked at that commit before the rebuild; an entry the film names but the
   commit does not hold would refuse the check.
7. **The two English caption rate exceptions stay** (the owner's words of 2026-12-06 23:40, D-121):
   ch1-5 segment 05.1's cue and ch6-11 segment 28.8's, each with its measured rate and its reason.
8. **Thought 25.5's join is not re-recorded** (D-121): the take is natural and the assembly's
   0.06-second release ramp cuts its decaying tail; no declared value can shorten the ramp, whose
   range is `[0.06, 0.3]`. The engine Change that fixes the join for every film follows this
   landing, and until then the finding is recorded in the Change's tasks, not silently accepted.
9. **The review reopens, and its text carries the definition once.** The published 1.3.1 films keep
   their acceptance; no earlier review transfers. The December declaration already quotes the shared
   rules' single definition of 信、达、雅, each level's `asks` opening with the definition's first
   sentence word for word, and the reviewer prompt says the levels are "the shared rules' one
   definition, each level's first sentence quoted above word for word". The 1.3.1 declaration
   glossed it instead ("faithful, clear and elegant (信、达、雅): plain spoken language a person
   would say…"); that wording leaves with its tree, and C-6 is met by what the December text already
   carries, which this Change checks rather than rewrites.
10. **The script's declaration loses what the release derives, and the test follows.** The test of
    the film's declaration (`tests/test_film.py`) reads the lock's tag, the editions, the player's
    palette and the listening plan; it follows the release's places and fields, and its golden
    receipts move with the scripts.
11. **The film's own `mise run film:*` tasks retire.** Every one of them calls a verb or a module
    `v0.44.1` no longer has (`filmkit.produce` is gone), so each would refuse where it stands. The
    engine's verbs own those steps directly — `filmkit supply`, `filmkit check`,
    `filmkit narrate --edition all`, `filmkit build all`, `filmkit verify --technical-only` — and
    `AGENTS.md` and `README.md` name them where the retired tasks stood. The configuration keeps
    what is not the film pipeline: the tool versions, the dependency check, the formatting, linting
    and the Python tests, and its lockfile platforms.
12. **A changed pronunciation part carries the takes; it does not re-record them.** The
    union (decision 2) changes each edition's part, and a take binds its part's whole-file
    SHA-256, so every retained take stands under a former digest. `filmkit.narration.carry`
    plans each job's former requests from the digests its receipts state and carries the take
    where its spoken text, thoughts, seeds and settings are unchanged; a segment whose spoken
    text an edit changes is narrated anew. The landing therefore places each copy's
    `recordings/` under the lane's `build/` before the build, and the narration reuses or
    carries every take whose text did not change.
13. **The picture's module tree lands with the edition, because the edition's scenes are its
    content.** Options: (a) land `content/` alone and leave the picture at 1.3.1's eight chapters,
    whose scenes name segments the December script does not hold; (b) bring the twelve chapter
    copies' `picture/film/` modules and their bundle. Chosen: (b). The composition draws by segment
    id, so a film whose script changed and whose picture did not would paint the wrong scenes; the
    copies' tree is what drew the previews the proposal measures, and its bundle is what those
    previews ran. No scene's code was rewritten in the landing: every module was copied from the
    tree that produced the tracked December bundle, and the bundle is rebuilt from them.
14. **Four modules past the code ceiling are split by what they hold, and the split is proved to
    paint no differently.** `case/objects.js` (784 effective lines), `scenes/f07/scene.js` (653),
    `scenes/f02/scene.js` (525) and `scenes/f25/scene.js` (518) exceed the 500-line ceiling the
    repository's own gate applies to every authored file (the owner's words of 2026-11-16: every
    ceiling is 500). The gate's own repair is "split the file by semantic ownership into a
    subdirectory of modules"; `scenes/p03/` and `f21`/`f22` already follow that shape. So
    `case/objects.js` keeps its import surface as a barrel over `weight.js`, `arrival.js`,
    `figure.js`, `signs.js`, `forms.js` and `text.js`, and each scene keeps its registration in
    `scene.js` over one module a stage group, the private helpers each module needs written again
    in place, as `ids` already is in every scene module. No scene's import changes: a scene asks
    `../../case/objects.js` for an object, as before. The split changes the bundle's bytes — the
    modules' path comments and their order change — so `picture/film.js` is `bf2baccc…`/454166
    bytes against the pre-split `b2709b11…`/452797, and `filmkit verify` reads the four
    `stage-picture` records and the nodes behind them as stale against it. The landing also
    retires the 1.3.1 prototype tree the copies did not carry (`scenes/p01–p30` and the three
    `drawing/` modules and `naming/placement.js` only they read); the one module of it the case
    still reads, `prices.js`, moves to `case/prices.js`. The picture nodes are not re-staged
    here: `check-picture` refuses 12 gated findings in Chinese and 5 in English, which the
    proposal leaves to the Change that does the picture work, and `verify` refuses until that
    work passes, so the edition's review cannot open before it. What proves the split changed no
    picture is a per-frame paint trace: every paint of both editions at 177 fixed times (six
    through each voice span, the first and last frames) hashed with its kind, colour, alpha,
    width, dash, sampled geometry and text, equal frame for frame to the same trace of the bundle
    before the split (`build/evidence/adopt-the-december-edition/paint-trace.txt`).
15. **The edition adopts `v0.45.0`'s speaking-rate control before it ships.** The owner's words of
    10 December put the engine's own control of a thought's speaking rate ahead of this edition and
    it ships after that (D-155, D-156). `content/film.toml`'s `[narration.flow]` declares
    `speaking_rate_limit = { en = 6.90 }`, the English line the owner named (D-160); no Chinese
    line stands, because the Chinese edition's fastest thought reads 7.31 and he held only the
    English edition to one. The English cast binds two rate references — 0.92, which he heard and
    kept as his voice (D-159), and 0.85, which he chose for 27.1 (D-161) — each made once by
    `filmkit edit --edits` with one tempo and bound by digest and derivation; 0.97 is not declared.
    A thought the line refuses is narrated again from the reference of its tempo: nine at 0.92
    (17.3 needs two of its three seeds), 27.1 at 0.85, and 26.12 keeps a retake at 0.92 on his
    「都重录」. Both editions are rebuilt on the new takes, the four picture repairs are checked on
    the new media, and round 5 judges them. The film also takes what 0.44.2 and 0.45.0 moved:
    Python `>=3.14,<3.15`, ETHOS 0.2.0-beta.14, `puppeteer-core` 26.0.0 and
    `@puppeteer/browsers` 3.3.1. A take at 6.90 or below that still misses the review's span, or
    one whose voice he hears as no longer his, goes back to him (27.14 is the one seen so far).

## Risks / Trade-offs

- **A merge that drops an exception.** The union is checked by the engine's loader and by the
  repository's check: an exception, floor, term reference or heard record that names a thought the
  script does not hold refuses. The tasks' comparison of the two copies' item counts is the second
  check.
- **A stale entry after the union.** A reading or pronunciation target that belongs to a sentence
  the December text removed would stand unused; the check's staleness gates name it, and the
  landing removes it with the reason recorded.
- **A longer film.** About 1698 and 1605 seconds against the old exact 1500; the 30-minute cap holds
  with about 100 seconds to spare in Chinese. The narration is not cut to fit a target.
- **The lock's npm versions.** A package at a version the release does not name would build a
  different player or picture; the tasks pin them from the release's own record and the check
  compares them.
- **The picture's gates still refuse** the four previews, as the proposal says; the edition is not
  deliverable until the picture work passes them, and this Change does not pretend otherwise.

## Migration Plan

1. Pin filmkit `v0.44.1` and the npm packages; install from the lock offline.
2. Write the merged content: the scripts, the declaration, concepts, the per-edition readings,
   pronunciation and casts, the source manifest at `v10.3.0`, and the entry page.
3. Update `AGENTS.md`'s Film Contract, the specifications through this Change, and `CHANGELOG.md`.
4. Rebuild both editions — supply, narration where a text changed, assembly, picture, previews — and
   measure the runtimes; run the repository's check.
5. Independent review of the Change, then the review of the edition; the release and the
   essentials repository's retirement follow that review.
