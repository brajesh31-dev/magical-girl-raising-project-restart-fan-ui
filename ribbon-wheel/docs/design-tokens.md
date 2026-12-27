# Ribbon Wheel: visual system and customization

[Stylesheet](../ribbon-wheel.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Round wheel with responsive diameter capped250px, white border, existing CSS conic gradient and separate ratio text. Preserve labels and count math, review actual color/contrast without treating wheel as material measurement.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three independent ranges1–10 determine shares as100×each/total, no zero denominator under native bounds. Builds conic-gradient with first two cumulative percentage stop boundaries; textual three percentages independently rounded to one decimal. Default3,3,4 produces30.0/30.0/40.0. Decorative CSS ratio visualization only, not real materials, color mixing, physical properties or measurements.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
