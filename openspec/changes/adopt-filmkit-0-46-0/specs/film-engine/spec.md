# Spec Delta

## ADDED Requirements

### Requirement: Each edition declares its release date

Each edition's script SHALL declare the edition's release date in its `release` block as an ISO
calendar date. Packaging SHALL read that date, and SHALL refuse an edition whose script declares
none, or a value that is not a date, before it writes anything.

#### Scenario: An edition states its release date

- **WHEN** an edition's script is read for a package
- **THEN** its `release` block holds a date in ISO calendar form, and the delivered film carries
  that date as its creation time

#### Scenario: An edition without a date refuses

- **WHEN** a script's `release` block holds no date, or a value that is not a date
- **THEN** packaging refuses before packaging that edition and names the script and the key
