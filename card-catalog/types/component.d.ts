/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#kind": HTMLSelectElement;
  readonly "#catalog": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
