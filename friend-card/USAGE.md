# Use Friend Card

Open [the source demo](index.html) from fresh state; use invented nonprivate sample values.

1. fill `#recipient` with `Sample recipient` → `#to` text `Dear Sample recipient,`.
2. fill `#body` with `A sample paper note.` → `#message` text `A sample paper note.`.
3. fill `#sender` with `Sample sender` → `#from` text `With friendship, Sample sender`.

Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed.

No real message, schedule, booking, equipment, navigation or external actions. [Testing](TESTING.md)
