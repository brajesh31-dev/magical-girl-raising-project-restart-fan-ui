/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#number": HTMLInputElement;
  readonly "#glow": HTMLInputElement;
  readonly "#scheme": HTMLSelectElement;
  readonly "#lanterns": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
