# Supply Split: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Blank and nonnumeric effective0; values above100 clamp, negative clamp0, fractions floor. Native valid teams expected. The remainder not redistributed, no per-team manual controls. Fictional arithmetic only, no actual supply, purchase, resource or export.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Default17/3 →Team1:5 and2 left over. Enter count101: effective100; cards33 each and1 left. Enter 7.9: effective7; 2 each and1 left. Choose teams2:3 each and1 left. Clear count→0. No real allocation.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check supply-split/supply-split.js
node --test supply-split/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
