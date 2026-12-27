# Testing Friend Card

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test friend-card/tests/contract.test.cjs
TEST_ONLY=friend-card node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. fill `#recipient` with `Sample recipient` → `#to` text `Dear Sample recipient,`.
2. fill `#body` with `A sample paper note.` → `#message` text `A sample paper note.`.
3. fill `#sender` with `Sample sender` → `#from` text `With friendship, Sample sender`.

Native labels and textual output; explicit local Download button separate from sending (no send control).

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
