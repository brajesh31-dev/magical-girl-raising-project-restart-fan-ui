# Mosaic Painter: visual system and customization

[Stylesheet](../mosaic-painter.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Five-column square grid and inline palette backgrounds; base white. Preserve controls, focus and summary text. Current name-only limitation should be tested rather than claiming accessible individual color readouts.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private 25-cell array initially white; activating tile assigns selected native paint color and pushes previous full array snapshot. Summary counts nonwhite cells (not distinct colors or number of strokes). Clear saves snapshot then empties to white; Undo pops previous state. No per-cell white option; no physical mosaic manufacture, pigment recipe or file output.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
