## MODIFIED Requirements

### Requirement: Film-bound sources stay as published

The release manifest SHALL record the SHA-256 of each film-bound source, a tracked file whose exact bytes the build reads and that no formatter rewrites, as the declaration's `[release] sources` names them. The portable proof SHALL hold the format policy's film-bound sources to those the declaration names, and the comparison SHALL refuse before comparing any layer when one differs from the manifest.

#### Scenario: A changed film-bound source refuses

- **WHEN** a film-bound source differs by one byte from the release manifest
- **THEN** the comparison refuses before comparing any layer and names the source

#### Scenario: Every source kept from formatters is recorded

- **WHEN** the format policy keeps a tracked file from every formatter as a film-bound source
- **THEN** the declaration's `[release] sources` names it, and the portable proof fails where the policy and the declaration name different files
- **AND** the release manifest records that file's SHA-256
