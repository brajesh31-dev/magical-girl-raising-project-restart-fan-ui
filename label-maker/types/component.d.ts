/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#text": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#border": HTMLSelectElement;
  readonly "#save": HTMLButtonElement;
  readonly "#label": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
