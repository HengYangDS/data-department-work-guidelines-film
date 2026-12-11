# film-engine Specification

## Purpose

Keep the film engine reusable by a second film: every film-specific value comes from that film's declaration and content, never from the engine.

## Requirements

### Requirement: A film declares its parameters

The film SHALL declare its parameters in one `film.toml` the engine reads first, and SHALL refuse
an invalid or incomplete declaration or script before any work. Each script SHALL declare its
title, chapters, editorial intent, voice performance, caption timing and segments, and SHALL state
no author, language, duration, frame rate or credits. The engine SHALL derive the author, the 60
fps frame rate and each segment's chapter index and title from the declaration and the script's
chapters.

#### Scenario: The declaration holds every parameter

- **WHEN** a film's declaration is read
- **THEN** it holds the film's file prefix, delivery folder, entry page, author, source manifest,
  the length of its credits in whole seconds, and each edition's summary, caption terms, picture,
  player colours, review prompt, floors and dimensions, pronunciation contract, narration flow,
  terms and hearings, caption rate exceptions, and its release's sources and register-check forms

#### Scenario: Each edition's content stands at its derived place

- **WHEN** an edition is built
- **THEN** its script, voice reference, pronunciation and readings stand in `content/<code>/` at
  the places its code derives, and its reference recording and cover at the places the film's
  prefix and the code derive
- **AND** no edition's folder holds a player page

#### Scenario: An invalid declaration refuses before work

- **WHEN** the declaration omits an edition or the credits' length, names a file that is
  missing, gives a malformed file prefix or a review floor outside 0 to 100, or an edition's
  folder holds a player page
- **THEN** the engine refuses when it loads, before any synthesis, and names each failing field
- **AND** it never supplies a length for the credits it was not given

#### Scenario: Scripts that disagree refuse before work

- **WHEN** a script's segments name a chapter its own chapters do not hold, or the declaration
  names an edition whose script is missing
- **THEN** the engine refuses before any work and names the segment, the chapter or the edition
  it refused

#### Scenario: The declaration derives what no script states

- **WHEN** an edition's script is read for a build
- **THEN** its timeline takes the film's author, the engine's 60 fps and each segment's chapter
  index and title from the declaration and the script's chapters
- **AND** a segment that names a chapter the script does not hold refuses before any work

#### Scenario: Every named edition and listener is one the film declares

- **WHEN** an exception, a clarity floor, a term reference or a record of hearing names an
  edition the declaration does not hold, or a record of hearing names a listener other than the
  film's author
- **THEN** the engine refuses when it loads and names the field and the name it refused

#### Scenario: The film's readings derive its listening plan

- **WHEN** the listening plan is derived from the current scripts
- **THEN** it takes the film's Mandarin readings, heteronyms, variants and grammar from the
  declared readings file
- **AND** a change to the declared readings changes the plan it derives, so no reading comes
  from the engine's own content

### Requirement: The engine is a pinned release

The film SHALL take its engine from one filmkit release, pinned by its tag and commit in the
lock, and SHALL NOT track a copy of the engine's sources. The lock SHALL keep the exact versions
of the engine and of the npm packages that built the current edition.

#### Scenario: The lock pins the engine's release

- **WHEN** the dependencies are installed from the lock
- **THEN** the installed filmkit reports the version of the release the lock names, built from
  that tag's commit
- **AND** no engine source file is tracked in the repository

#### Scenario: A rebuild with the release reproduces the published films

- **WHEN** both editions are rebuilt with the pinned release from a clean checkout and its
  declared supply
- **THEN** the comparison with the current edition's recorded release passes every layer of the
  reproduction standard
- **AND** a layer that differs fails the comparison and names the edition, layer and asset
