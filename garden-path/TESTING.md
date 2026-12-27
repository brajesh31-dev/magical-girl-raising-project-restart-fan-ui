# Testing Garden Path

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test garden-path/tests/contract.test.cjs
TEST_ONLY=garden-path node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. click `#up` → `#steps` text `0 steps`.
2. click `#right` → `#steps` text `1 steps`.
3. click `#down` → `#steps` text `1 steps`.
4. click `#reset` → `#steps` text `0 steps`.

Native directional buttons, textual steps/ARRIVED; cells are decorative spans and do not have individual accessible names. No keyboard arrow shortcut implied.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
