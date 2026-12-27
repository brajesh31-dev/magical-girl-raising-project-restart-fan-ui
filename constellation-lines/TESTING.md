# Testing Constellation Lines

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test constellation-lines/tests/contract.test.cjs
TEST_ONLY=constellation-lines node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. click `#connect` → `#summary` text `1 CONNECTIONS`.
2. click `#connect` → `#summary` text `1 CONNECTIONS`.
3. select `#to` with `1` → `#summary` text `1 CONNECTIONS`.
4. click `#connect` → `#summary` text `1 CONNECTIONS`.
5. click `#undo` → `#summary` text `0 CONNECTIONS`.

Native endpoint selects/buttons, text connection count, decorative SVG not the only cue.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
