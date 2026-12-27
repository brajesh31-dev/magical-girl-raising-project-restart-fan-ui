/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#number": HTMLInputElement;
  readonly "#size": HTMLInputElement;
  readonly "#gap": HTMLInputElement;
  readonly "#beads": HTMLDivElement;
  readonly "#length": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
