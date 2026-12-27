# Testing Bloom Calendar

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test bloom-calendar/tests/contract.test.cjs
TEST_ONLY=bloom-calendar node tools/test-components.cjs
```

The new static contract verifies exact baseline runtime/art hashes, native IDs and fixture structure without browser.

1. named `Mon · —` → `#summary` text `1 DAYS`.
2. select `#flower` with `Daisy` → `#summary` text `1 DAYS`.
3. named `Mon · Rose` → `#summary` text `0 DAYS`.
4. named `Mon · —` → `#summary` text `1 DAYS`.
5. click `#reset` → `#summary` text `0 DAYS`.

Generated weekday buttons show current flower/blank and aria-pressed; rebuilt list may lose focus.

These source-derived fixture expectations are not yet hosted/browser results. No download actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
