# Use Flower Workshops

Open [the source demo](index.html) from fresh state; use invented nonprivate sample values.

1. click `#book` → `#summary` text `1 RESERVED`.
2. click `#book` → `#status` text `That space is occupied.`.
3. select `#time` with `11:00` → `#summary` text `1 RESERVED`.
4. click `#book` → `#summary` text `2 RESERVED`.
5. click `#schedule .card:first-child button` → `#summary` text `1 RESERVED`.

Add trims nonempty invented workshop name and native room/time slot; rejects duplicate room+time pair, no date or duration logic. Remove splices chosen row, Add fields retained and previous status may persist after remove. No real reservation, workshop, event booking/payment or external communication.

No real message, schedule, booking, equipment, navigation or external actions. [Testing](TESTING.md)
