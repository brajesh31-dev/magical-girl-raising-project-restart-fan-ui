/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#charm": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#remove": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#tray": HTMLDivElement;
  readonly "#total": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
