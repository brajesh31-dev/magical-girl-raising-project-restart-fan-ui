# Testing Bead Length

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test bead-length/tests/contract.test.cjs
TEST_ONLY=bead-length node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. fill `#number` with `10` → `#length` text `98 mm`.
2. fill `#gap` with `0` → `#length` text `80 mm`.
3. fill `#size` with `4` → `#length` text `40 mm`.

Labelled ranges and numeric length text independent of decoration.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
