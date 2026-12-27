# Accessibility: Event Overlap

Native ranges labelled and text overlap independent of visual track.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](event-overlap.css) · [Testing](TESTING.md)
