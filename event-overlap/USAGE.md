# Use Event Overlap

Open [the source demo](index.html) from fresh state; use invented nonprivate sample values.

1. fill `#b` with `60` → `#overlap` text `0 min overlap`.
2. fill `#b` with `20` → `#overlap` text `30 min overlap`.
3. fill `#bd` with `15` → `#overlap` text `15 min overlap`.

Four sliders model same fixed 180-minute track. Overlap max(0,min(endA,endB)-max(startA,startB)); touching endpoints zero. Track inline percentage offset/width, no real event booking, timeline calendar, notifications or actual scheduling.

No real message, schedule, booking, equipment, navigation or external actions. [Testing](TESTING.md)
