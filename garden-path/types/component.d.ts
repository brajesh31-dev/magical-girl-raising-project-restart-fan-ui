/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#up": HTMLButtonElement;
  readonly "#down": HTMLButtonElement;
  readonly "#left": HTMLButtonElement;
  readonly "#right": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#path": HTMLDivElement;
  readonly "#steps": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
