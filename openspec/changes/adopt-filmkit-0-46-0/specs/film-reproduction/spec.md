# Spec Delta

## ADDED Requirements

### Requirement: The comparison holds tags apart from the packaging labels

The reproduction comparison SHALL compare each film's tags apart from the three that record the
packaging itself — the encoder, `creation_time` and the QuickTime CreationDate — because they name
when and by what release an edition was packaged, not what it holds.

#### Scenario: Another release's packaging alone passes

- **WHEN** a rebuild's film differs from the published one in the encoder and the two creation-time
  tags alone, and every other layer matches
- **THEN** the comparison passes and names the encoder and the two creation-time tags as excluded
