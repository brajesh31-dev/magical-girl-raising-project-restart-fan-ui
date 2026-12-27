# Troubleshooting Garden Path

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](garden-path.js) and actual load order. |
| Value edit has no effect | Dispatch actual native event, not only property assignment. |
| Unexpected state | Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice. |
| Reload lost state | Expected ephemeral demonstration. |
| Missing source art | Authorized source assets excluded from strict package. |

Report revision, browser, viewport, exact action, expected and observed text only with invented sample data. [Testing](TESTING.md)
