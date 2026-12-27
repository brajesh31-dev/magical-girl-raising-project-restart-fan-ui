# Use Bloom Calendar

Open [the source demo](index.html) from fresh state; use invented nonprivate sample values.

1. named `Mon · —` → `#summary` text `1 DAYS`.
2. select `#flower` with `Daisy` → `#summary` text `1 DAYS`.
3. named `Mon · Rose` → `#summary` text `0 DAYS`.
4. named `Mon · —` → `#summary` text `1 DAYS`.
5. click `#reset` → `#summary` text `0 DAYS`.

Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling.

No real message, schedule, booking, equipment, navigation or external actions. [Testing](TESTING.md)
