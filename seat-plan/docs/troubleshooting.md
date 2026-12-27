# Seat Plan: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Selected guest changes only future empty assignment; occupied click always clears rather than replacing. Duplicate rejection sets status, subsequent successful click writes Updated seating. No reset except clearing seats/reload. Existing source-only labels omitted from new contracts/examples; generic candidate requires host-owned neutral values. No actual personal roster or data export.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

From default empty, click first seat →1/4 SEATED. Click second empty seat with same default selection →still1/4 and Guest already seated. Click first occupied to clear →0, then click second →1. No named presets repeated or actual booking.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check seat-plan/seat-plan.js
node --test seat-plan/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
