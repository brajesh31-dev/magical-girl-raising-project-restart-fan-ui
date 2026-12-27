/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#recipient": HTMLInputElement;
  readonly "#body": HTMLTextAreaElement;
  readonly "#sender": HTMLInputElement;
  readonly "#save": HTMLButtonElement;
  readonly "#to": HTMLHeadingElement;
  readonly "#message": HTMLParagraphElement;
  readonly "#from": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
