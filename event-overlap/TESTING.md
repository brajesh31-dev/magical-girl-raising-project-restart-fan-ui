# Testing Event Overlap

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test event-overlap/tests/contract.test.cjs
TEST_ONLY=event-overlap node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. fill `#b` with `60` → `#overlap` text `0 min overlap`.
2. fill `#b` with `20` → `#overlap` text `30 min overlap`.
3. fill `#bd` with `15` → `#overlap` text `15 min overlap`.

Native ranges labelled and text overlap independent of visual track.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
