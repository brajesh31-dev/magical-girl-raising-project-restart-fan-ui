# Testing Charm Tray

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test charm-tray/tests/contract.test.cjs
TEST_ONLY=charm-tray node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. click `#add` → `#total` text `1/8 charms`.
2. select `#charm` with `Moon` → `#total` text `1/8 charms`.
3. click `#add` → `#total` text `2/8 charms`.
4. click `#remove` → `#total` text `1/8 charms`.
5. click `#reset` → `#total` text `0/8 charms`.

Native type/add/remove/reset controls; count independent of symbols.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
