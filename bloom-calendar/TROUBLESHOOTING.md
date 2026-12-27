# Troubleshooting Bloom Calendar

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](bloom-calendar.js) and actual load order. |
| Value edit has no effect | Dispatch actual native event, not only property assignment. |
| Unexpected state | Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling. |
| Reload lost state | Expected ephemeral demonstration. |
| Missing source art | Authorized source assets excluded from strict package. |

Report revision, browser, viewport, exact action, expected and observed text only with invented sample data. [Testing](TESTING.md)
