# Sticker Roster: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Selecting even occupied slot is normal; no real role assignment. Duplicate click deselects rather than no-op snapshot. Accepted swap status can be stale after undo/reset, count authoritative. No actual staffing, portrait extraction, images or exports. Source-gallery-only due named runtime and fixed WebP.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Activate first slot and same slot again: no swaps, selection clears. Select first then second:1 SWAPS. Undo restores0. Reset restores0. Fixture deliberately uses slot positions and pressed state only, no named portrait assertions or actual image output.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check sticker-roster/sticker-roster.js
node --test sticker-roster/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
