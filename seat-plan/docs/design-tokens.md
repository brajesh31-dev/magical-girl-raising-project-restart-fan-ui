# Seat Plan: visual system and customization

[Stylesheet](../seat-plan.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Two-column grid with min-height85px and wrapping names; count and pressed state independent of color. Preserve fictional state labels and focus. No real venue map, availability, credential or reservation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four private empty toy seats. Clicking occupied seat clears it; clicking empty reads current host-owned guest select value and rejects duplicate if already assigned elsewhere, else stores selected string. Summary occupied count. Source HTML contains four existing fictional presets but generic JS has no embedded names. Supply neutral fictional unique nonempty options in independent code-only host; no actual reservation, personal information, event seating or availability.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
