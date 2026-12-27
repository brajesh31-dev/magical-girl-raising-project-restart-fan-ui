/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#new": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#tasks": HTMLDivElement;
  readonly "#progress": HTMLProgressElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
