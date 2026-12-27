# Testing Label Maker

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test label-maker/tests/contract.test.cjs
TEST_ONLY=label-maker node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. fill `#text` with `Sample box` → `#label` text `Sample box`.
2. select `#border` with `dashed` → `#label` text `Sample box`.
3. select `#color` with `#bdebdc` → `#label` text `Sample box`.

Native text/select labels, rendered literal text; explicit local Download button.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
