# Troubleshooting Flower Workshops

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](flower-workshops.js) and actual load order. |
| Value edit has no effect | Dispatch actual native event, not only property assignment. |
| Unexpected state | Add trims nonempty invented workshop name and native room/time slot; rejects duplicate room+time pair, no date or duration logic. Remove splices chosen row, Add fields retained and previous status may persist after remove. No real reservation, workshop, event booking/payment or external communication. |
| Reload lost state | Expected ephemeral demonstration. |
| Missing source art | Authorized source assets excluded from strict package. |

Report revision, browser, viewport, exact action, expected and observed text only with invented sample data. [Testing](TESTING.md)
