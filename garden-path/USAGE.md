# Use Garden Path

Open [the source demo](index.html) from fresh state; use invented nonprivate sample values.

1. click `#up` → `#steps` text `0 steps`.
2. click `#right` → `#steps` text `1 steps`.
3. click `#down` → `#steps` text `1 steps`.
4. click `#reset` → `#steps` text `0 steps`.

Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice.

No real message, schedule, booking, equipment, navigation or external actions. [Testing](TESTING.md)
