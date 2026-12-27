# Testing Card Catalog

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test card-catalog/tests/contract.test.cjs
TEST_ONLY=card-catalog node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. select `#kind` with `Garden` → `#summary` text `2 CARDS`.
2. select `#sort` with `za` → `#catalog .card:first-child` text `✿ Rose · Garden`.
3. fill `#query` with `Daisy` → `#summary` text `1 CARDS`.
4. select `#kind` with `Sky` → `#summary` text `0 CARDS`.

Native query/kind/sort and text result count; card glyph supplemental.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
