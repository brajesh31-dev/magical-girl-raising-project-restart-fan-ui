# Testing Garden Checklist

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test garden-checklist/tests/contract.test.cjs
TEST_ONLY=garden-checklist node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. click `#add` → `#summary` text `0/2 COMPLETE`.
2. press `#tasks .row:first-child input` with `Space` → `#summary` text `1/2 COMPLETE`.
3. click `#clear` → `#summary` text `0/1 COMPLETE`.

Generated labelled native checkbox; redraw may lose focus. Text progress independent of meter.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
