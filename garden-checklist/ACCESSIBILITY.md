# Accessibility: Garden Checklist

Generated labelled native checkbox; redraw may lose focus. Text progress independent of meter.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#new` | `HTMLInputElement` | maxlength=60 |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](garden-checklist.css) · [Testing](TESTING.md)
