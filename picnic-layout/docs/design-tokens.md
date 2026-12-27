# Picnic Layout: visual system and customization

[Stylesheet](../picnic-layout.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square grid with 28px symbols and visible occupancy cue; preserve accessible names/pressed state and actual count. No physical placement or real event service.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Nine toy places start empty. Native selected pattern Flowers/Stars/Hearts determines symbol added when empty button activated. Clicking any occupied place clears it rather than replacing with currently selected pattern. Summary occupied count over9. Clear empties all, keeps current selector. No real venue, seats, reservation, external event or food guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
