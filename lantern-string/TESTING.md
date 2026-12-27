# Testing Lantern String

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test lantern-string/tests/contract.test.cjs
TEST_ONLY=lantern-string node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. fill `#number` with `9` → `#summary` text `9 LANTERNS`.
2. fill `#glow` with `0` → `#summary` text `9 LANTERNS`.
3. select `#scheme` with `Mint` → `#summary` text `9 LANTERNS`.
4. fill `#number` with `3` → `#summary` text `3 LANTERNS`.

Native ranges/select and readable lantern count independent of glow.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
