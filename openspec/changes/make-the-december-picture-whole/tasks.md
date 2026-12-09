Every heavy command named here — the assemblies, the picture checks, the previews and the repository's check — runs as
the child of one host ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host
rules. The evidence named here is in `build/evidence/make-the-december-picture-whole/` of the lane. The commands
that write or churn the script and the modules run here, in the session; only the measured runs take a ticket.

## 1. The marks the picture needs

- [x] 1.1 Add the anchors the still runs need inside already-recorded thoughts, in both editions' scripts: 05.1's
      reliance clause, 26.2's growth passage, 27.13-27.14's next-step passage, 28.4's confirmation clause and 28.8's
      work in others' hands (design decision 2, its table). Done when each segment's `text` digest equals the value
      before the change, `filmkit.narration.anchors` reports no broken rule, and every anchor opens and closes inside
      one thought against words the take already holds.
- [x] 1.2 Add 28.4's two cut words — the confirmation's own and 「只有本人」 — and no anchor beyond them (design
      decision 3). Done when both editions' 28.4 carries the anchors its two states cut on and no other segment's
      anchor set changed.

## 2. The picture the words ask for

- [x] 2.1 Recompose 28.4 as the two states design decision 3 names, the confirmation first. Done when the
      confirmation's marks arrive each on its own words, the interval 1607.90-1616.75 of the Chinese edition carries
      visible ink and motion in every half second, 「本人」 becomes legible no later than 0.5 s after its clause, and
      the stage's lit box stands within 90 px of x 960 throughout.
- [x] 2.2 Draw the passages design decision 2's table names in 05, 11, 13, 26, 27 and 28, in both editions, each
      mark on its own words. Done when no still run of 2.5 s or more remains during speech in either edition.
- [x] 2.3 Compose 13.7's conflict and 11.7's projections so the frame the cut opens on meets the cover floor (design
      decision 4). Done when `frame sparse_runs` and `frame thin_runs` read no run at 0 % in either edition.
- [x] 2.4 Rebuild `picture/film.js` from `picture/film/` and stage both editions' pictures. Done when the bundle
      equals `bundle()`, the paint trace of both editions shows the changes this Change intends and no other, and
      each edition's uncaptioned stage is the current one.

## 3. The gates

- [x] 3.1 Run both editions' picture checks, each under its own host ticket. Done when both `picture-gates.json`
      files carry `verdict: "pass"` with no gated finding and no stale exception.
- [x] 3.2 Run both editions' previews from their new pictures. Done when each preview's audited stretch reads no
      gated finding and the two previews are the film's current picture. Both read `pass` over the whole edition on
      2026-12-08: zh `[0, 1658]` 49741 frames, en `[0, 1600]` 48001 frames, each under its own host ticket.

## 4. What did not move

- [x] 4.1 Prove the narration unchanged: run both editions' assemblies and read back their takes and runtimes. Done
      when every thought's take is reused (none generated), both assembled runtimes are 1696 s (zh) and 1603 s (en),
      and every segment's `text` digest equals the landing Change's.
- [x] 4.2 Run the repository's check on the lane's head, under one host ticket. Done when it passes and its counts are
      recorded here. Passed 2026-12-08 01:52: node `tests/picture` 29 tests, 22 pass, 7 skipped, 0 fail (9.5 s);
      Markdown format check clean; pytest `tests` 14 passed, 2 skipped (12.96 s). Log and ticket lines in the evidence.

## 5. Review and close

- [x] 5.1 Answer the picture findings the landing Change deferred to this one, in the code or in
      `build/evidence/make-the-december-picture-whole/review-answers.md` with the reason. Done when each of the seven
      named findings carries an answer.
- [x] 5.2 Give this Change one independent review before its archive, by a reviewer that has not seen it. Done when
      every finding is answered in the Change or in its code. `ocr` read the ten changed files on 8 December and
      raised 13 findings (2 high, 5 medium, 6 low), every one answered in `review-answers.md` — 8 changed in the
      code, 4 in their comments, 1 kept with its measured reason — and the two gaps the run left (`partial`: two
      groups out of rounds, one refused `file_read`) are named there as item 14.
- [x] 5.3 Reopen the landing Change's 6.2 — the edition's own review — with both pictures passing. Done when 6.2 can
      run, or the remaining block is named with the Change that carries it. Both pictures pass (50881 and 48091
      frames, no gated finding), and 6.2's own sound gate now reads: the English edition passes; the Chinese refuses
      on one finding, thought 25.5 ending abruptly as delivered (D-124, the owner's ear of 7 December). That block is
      not this Change's: it is a join in filmkit's assembly, carried by a filmkit Change, with the re-record of
      segment 25 in this film's lane after it. 6.2 stands open on 25.5 and nothing else.

## 6. The second pass after the 25.5 retake

- [x] 6.1 Repair the two findings the retake's timeline shift exposed, in the picture and not in the measure:
      28.4's three refusals on one row about the centre (700, 960, 1250), and `link`'s quiet point taking a `land`
      share, 35 % at 13.7's schema link. Done when the mass audit over the rebuilt uncaptioned stage reads no
      `off_centre_mass` and the motion audit reads no finding: measured 8 December, the lean fell from −107.6 px to
      −65.3 px and the pop is gone, with the picture tests at 22 pass, 7 skipped, 0 fail
      (`two-findings-after-the-25.5-retake.md`).
- [x] 6.2 Run both editions' picture checks again on the repaired picture, each edition's own run, unwritten unless
      it passes. Done when both records carry `verdict: "pass"` with no gated finding and no stale exception, and
      neither edition's other picture findings (collisions, spacing, sync) rose while these two fell. Passed
      8 December: zh `b761863194c79ad8` on the row's stage (50881 frames, 0 gated, 20 recorded, 14:02:15) and
      `60ee4e2241ddc699` on the stage rebuilt after the English row's edit (same counts, 15:23:35), and en
      `a1cdc058e7128d95` (48091 frames, 0 gated, 19 recorded, 15:10:47) — both editions on composition
      `250763ae0c2b`, each bound to its own current uncaptioned stage. Gated findings fell from 2 (zh) and 1 (en)
      to none; recorded
      findings fell 22 → 20 (zh) and stayed 19 (en). The sync entries shifted with the 25.5 retake's timeline, not
      with these repairs — four gone, two new at 1.16 s and 1.54 s, none gated. The English row's placement took
      four runs: the collision at 14:02:54, two vertical findings from a name moved a row down at 14:28:26, a
      1.1 px `touching_marks` at 1000 at 15:03:57, and pass with the middle at 1015 at 15:10:47.

## 7. The edition review's round-0 picture findings

- [x] 7.1 Repair the picture findings of the December edition's own review, round 0 (the landing Change's 6.2), in
      the picture's modules and not in the measure: zh F2 (07's three reasons at one pitch), F5 (26.3–26.4's reach as
      three widening arcs), F6 (28.4's one row of three cards); en EN-01 (cover and opening share one title place,
      `TITLE_DY`, both tracked covers replaced by the engine's paintings), EN-10 (24.9's tile at the place alpha
      until its name), EN-13 (03 and 04: each column stacks its kind's name, the question it answers and that
      question's mark), EN-16 (04's rule rows on one left guide). Done when each changed stretch passes the engine's
      light audit (`filmkit preview <edition> --span <from>-<to> --audit-only`) in both editions and the picture
      tests pass: measured 8 December, every stretch `pass`, the picture tests 0 fail
      (`build/evidence/adopt-the-december-edition/round-0-picture-repairs.md`).
- [x] 7.2 Run both editions' picture checks on the repaired picture, under one host ticket. Done when both records
      carry `verdict: "pass"` with no gated finding: passed 8 December 22:13, zh 50881 frames, 0 gated, 20 recorded,
      en 48091 frames, 0 gated, 19 recorded, both on composition `36f962a2389f`
      (`log-check-picture-both-4.txt` in the landing's evidence).
- [x] 7.3 Cut the bridges of the English review's EN-11 that hold the previous picture over 1.0 s with no label of
      the new thought's first clause on the new thought's first word: 01.5, 02.5, 04.5 and 26.9 in both editions,
      07.9, 16.4 and 27.2 in English (the Chinese 07.9 cut is refused by the engine's audits and holds 0.91 s; Chinese
      16.4 opens on its roles, not its page; Chinese 27.2 cuts on its count). 27.8 keeps its cut on C's words and is
      declared: a stage opened on its
      heading alone is thin during speech, and C's question may not come before its clause. Done when each changed
      stretch passes the engine's light audit (`filmkit preview <edition> --span <from>-<to> --audit-only`) and its
      sync report no longer lists the thought as held over (or holds it at most 1.0 s). The audits wait on fresh
      `check`, `narrate`, `assemble:zh` and `assemble:en` nodes.

## 8. The edition review's round-1 picture findings

- [x] 8.1 Repair the picture findings of the edition review's round 1 that need no new spoken word, in the picture's
      modules and not in the measure: zh F1 (17.4's label paints the narration's own 「仍标为探索性的」), zh F3 (10.5's
      label paints the narration's 「截止时点」), zh F2 (28.8's two examples stand as one list under their group, in
      both editions), zh N10 (25.1's three lists stand in their spoken order), zh N11 (19.5's heading moves to its new
      place, not repainted there), en EN-10 (24.9 draws no tile before its name), en EN-11 (09.2 and 28.9 cut on the
      new thought's first word, or the held picture names its first clause). Done when each changed stretch passes the
      engine's light audit (`filmkit preview <edition> --span <from>-<to> --audit-only`) in both editions and the
      picture tests pass: measured 9 December, all 14 stretches `pass` on composition `752aab1fd3f0`, the picture
      tests 22 pass, 0 fail (`build/evidence/adopt-the-december-edition/round-1-picture-repairs.md`).
- [x] 8.2 Run both editions' picture checks on the repaired picture, under one host ticket. Done when both records
      carry `verdict: "pass"` with no gated finding: passed 9 December 08:45, zh 51301 frames, en 48481 frames, no
      gated finding (`log-check-picture-round-1-repairs.txt` in the landing's evidence).

## Evidence

`build/evidence/make-the-december-picture-whole/` holds each heavy run's START/DONE lines (`START-*.txt`), the
command logs (`log-*.txt`), both editions' before and after `picture-gates.json`, the paint trace before and after,
the take and runtime read-back, and `check-mise-run.txt`.
