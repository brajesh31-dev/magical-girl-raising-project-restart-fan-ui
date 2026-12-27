# Testing Flower Workshops

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test flower-workshops/tests/contract.test.cjs
TEST_ONLY=flower-workshops node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. click `#book` → `#summary` text `1 RESERVED`.
2. click `#book` → `#status` text `That space is occupied.`.
3. select `#time` with `11:00` → `#summary` text `1 RESERVED`.
4. click `#book` → `#summary` text `2 RESERVED`.
5. click `#schedule .card:first-child button` → `#summary` text `1 RESERVED`.

Native labels and generated generic Remove buttons (identical names); target row context needed, redraw may lose focus.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
