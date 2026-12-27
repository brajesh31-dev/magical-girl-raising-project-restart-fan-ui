# Accessibility: Cross Stitch

Generated buttons labelled Stitch number only, not color/filled semantics; read summary and inspect visual state, verify focus after redraw (not explicitly restored).

| Selector | Native element | Markup constraints |
|---|---|---|
| `#thread` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#stitch` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](cross-stitch.css) · [Testing](TESTING.md)
