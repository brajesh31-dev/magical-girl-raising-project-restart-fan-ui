/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#thread": HTMLSelectElement;
  readonly "#mirror": HTMLInputElement;
  readonly "#stitch": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
