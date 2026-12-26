# Tasks: adopt filmkit 0.53.0

## 1. The documents

- [ ] 1.1 `NOTICE` names filmkit 0.53.0 and `@lume/kiwi` 0.4.4. Done when the engine's `check` node
      reports no `documents` finding.

## 2. The stages on 0.53.0

- [ ] 2.1 `filmkit build compose-picture check` passes on the pinned engine. Done when `check` reports
      no finding.
- [ ] 2.2 `filmkit narrate --edition all` restates both editions' narration under 0.53.0 reusing every
      landed take. Done when the run reports no new synthesis.
- [ ] 2.3 `FILMKIT_PLACER=kiwi filmkit build check-picture:zh check-picture:en` passes both editions.
      Done when both gates pass with 0 gated findings.

## 3. Record and acceptance

- [ ] 3.1 `CHANGELOG.md` under `[Unreleased]` records the adoption; `openspec validate
adopt-filmkit-0-53-0 --strict` and the Markdown check pass.
- [ ] 3.2 A full proof passes under one host ticket at the Change's head; its record is kept under
      `build/evidence/adopt-filmkit-0-53-0/`.
