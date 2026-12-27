# Troubleshooting Friend Card

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](friend-card.js) and actual load order. |
| Value edit has no effect | Dispatch actual native event, not only property assignment. |
| Unexpected state | Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed. |
| Reload lost state | Expected ephemeral demonstration. |
| Missing source art | Authorized source assets excluded from strict package. |

Report revision, browser, viewport, exact action, expected and observed text only with invented sample data. [Testing](TESTING.md)
