## MODIFIED Requirements

### Requirement: A film declares its parameters

A film SHALL declare, in one `film.toml`, its file prefix, delivery folder, entry page, its
author, its source manifest, the length of its credits in whole seconds, and each edition's
summary and caption terms. It SHALL declare its picture, its player colours, its review prompt,
floors and dimensions, its pronunciation contract, its narration's flow, terms and hearings, its
caption rate exceptions, its release's sources and the forms it keeps against the register check.
Each edition's script, voice reference, pronunciation and readings SHALL stand in
`content/<code>/` at the places its code derives, and its reference recording and cover at the
places the film's prefix and the code derive; an edition's folder SHALL hold no player page. Each
edition's script SHALL declare its title, chapters, editorial intent, voice performance, caption
timing and segments, and SHALL state no author, language, duration, frame rate or credits. The
engine SHALL derive the film's author, the 60 fps frame rate and each segment's chapter index and
title from the declaration and the script's chapters. The engine SHALL refuse an invalid or
incomplete declaration or script before any work, naming each failing field.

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
