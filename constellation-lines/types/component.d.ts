/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#from": HTMLSelectElement;
  readonly "#to": HTMLSelectElement;
  readonly "#connect": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#sky": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
