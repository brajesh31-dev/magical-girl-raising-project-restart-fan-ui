# Troubleshooting Card Catalog

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](card-catalog.js) and actual load order. |
| Value edit has no effect | Dispatch actual native event, not only property assignment. |
| Unexpected state | Four fixed decorative cards filtered by lowercase untrimmed title query and exact kind, sorted A–Z or Z–A by title. All clears category restriction only; query retained. Card symbols and text are static, no real catalog lookup. |
| Reload lost state | Expected ephemeral demonstration. |
| Missing source art | Authorized source assets excluded from strict package. |

Report revision, browser, viewport, exact action, expected and observed text only with invented sample data. [Testing](TESTING.md)
