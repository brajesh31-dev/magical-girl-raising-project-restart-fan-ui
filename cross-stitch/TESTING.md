# Testing Cross Stitch

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test cross-stitch/tests/contract.test.cjs
TEST_ONLY=cross-stitch node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. named `Stitch 1` → `#summary` text `2 STITCHES`.
2. click `#undo` → `#summary` text `0 STITCHES`.
3. press `#mirror` with `Space` → `#summary` text `0 STITCHES`.
4. named `Stitch 1` → `#summary` text `1 STITCHES`.

Generated buttons labelled Stitch number only, not color/filled semantics; read summary and inspect visual state, verify focus after redraw (not explicitly restored).

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
