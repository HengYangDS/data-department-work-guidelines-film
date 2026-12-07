Every command here is light. No task changes a film source, build, test, gate or CI file.

## 1. The preamble

- [ ] 1.1 In `CHANGELOG.md`, replace the versioned convention sentence with the sentence ETHOS
      declares, keeping the repository's own opening sentence (design decisions 1 and 3). Done when
      `mise exec -- ethos status --root . --json` reports no `changelog-preamble` gap, and
      `npm run format:markdown:check` passes.
- [ ] 1.2 Confirm no released entry changed: `git diff --stat -- CHANGELOG.md` names one file, and
      `git diff -- CHANGELOG.md` shows changes above the first entry heading only (design decision
      2).

## 2. Check

- [ ] 2.1 Run `mise run check` on the lane's head as the child of one host ticket, and record the
      test counts here. Done when it passes.
