Every heavy command named here — the assemblies, the picture checks, the previews and the repository's check — runs as
the child of one host ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under the host
rules. The evidence named here is in `build/evidence/make-the-december-picture-whole/` of the lane. The commands
that write or churn the script and the modules run here, in the session; only the measured runs take a ticket.

## 1. The marks the picture needs

- [ ] 1.1 Add the anchors the still runs need inside already-recorded thoughts, in both editions' scripts: 05.1's
      reliance clause, 26.2's growth passage, 27.13-27.14's next-step passage, 28.4's confirmation clause and 28.8's
      work in others' hands (design decision 2, its table). Done when each segment's `text` digest equals the value
      before the change, `filmkit.narration.anchors` reports no broken rule, and every anchor opens and closes inside
      one thought against words the take already holds.
- [ ] 1.2 Add 28.4's two cut words — the confirmation's own and 「只有本人」 — and no anchor beyond them (design
      decision 3). Done when both editions' 28.4 carries the anchors its two states cut on and no other segment's
      anchor set changed.

## 2. The picture the words ask for

- [ ] 2.1 Recompose 28.4 as the two states design decision 3 names, the confirmation first. Done when the
      confirmation's marks arrive each on its own words, the interval 1607.90-1616.75 of the Chinese edition carries
      visible ink and motion in every half second, 「本人」 becomes legible no later than 0.5 s after its clause, and
      the stage's lit box stands within 90 px of x 960 throughout.
- [ ] 2.2 Draw the passages design decision 2's table names in 05, 11, 13, 26, 27 and 28, in both editions, each
      mark on its own words. Done when no still run of 2.5 s or more remains during speech in either edition.
- [ ] 2.3 Compose 13.7's conflict and 11.7's projections so the frame the cut opens on meets the cover floor (design
      decision 4). Done when `frame sparse_runs` and `frame thin_runs` read no run at 0 % in either edition.
- [ ] 2.4 Rebuild `picture/film.js` from `picture/film/` and stage both editions' pictures. Done when the bundle
      equals `bundle()`, the paint trace of both editions shows the changes this Change intends and no other, and
      each edition's uncaptioned stage is the current one.

## 3. The gates

- [ ] 3.1 Run both editions' picture checks, each under its own host ticket. Done when both `picture-gates.json`
      files carry `verdict: "pass"` with no gated finding and no stale exception.
- [ ] 3.2 Run both editions' previews from their new pictures. Done when each preview's audited stretch reads no
      gated finding and the two previews are the film's current picture.

## 4. What did not move

- [ ] 4.1 Prove the narration unchanged: run both editions' assemblies and read back their takes and runtimes. Done
      when every thought's take is reused (none generated), both assembled runtimes are 1696 s (zh) and 1603 s (en),
      and every segment's `text` digest equals the landing Change's.
- [ ] 4.2 Run the repository's check on the lane's head, under one host ticket. Done when it passes and its counts are
      recorded here.

## 5. Review and close

- [ ] 5.1 Answer the picture findings the landing Change deferred to this one, in the code or in
      `build/evidence/make-the-december-picture-whole/review-answers.md` with the reason. Done when each of the seven
      named findings carries an answer.
- [ ] 5.2 Give this Change one independent review before its archive, by a reviewer that has not seen it. Done when
      every finding is answered in the Change or in its code.
- [ ] 5.3 Reopen the landing Change's 6.2 — the edition's own review — with both pictures passing. Done when 6.2 can
      run, or the remaining block is named with the Change that carries it.

## Evidence

`build/evidence/make-the-december-picture-whole/` holds each heavy run's START/DONE lines (`START-*.txt`), the
command logs (`log-*.txt`), both editions' before and after `picture-gates.json`, the paint trace before and after,
the take and runtime read-back, and `check-mise-run.txt`.
