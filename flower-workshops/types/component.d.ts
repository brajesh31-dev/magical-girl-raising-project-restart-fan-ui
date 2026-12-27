/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#room": HTMLSelectElement;
  readonly "#time": HTMLSelectElement;
  readonly "#book": HTMLButtonElement;
  readonly "#schedule": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
