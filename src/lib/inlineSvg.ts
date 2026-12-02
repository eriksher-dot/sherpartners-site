/**
 * Prepares an approved brand SVG (TASK-S04 §2b, §8) for inlining: the artwork
 * is untouched; only the root accessibility attributes change. Inline copies
 * are decorative (the surrounding link or list carries the name), so
 * <title>/<desc> and their ids are removed to avoid duplicate ids on the page.
 * Inlining is needed so the page's Manrope applies to the live <text>.
 */
export function inlineDecorativeSvg(raw: string, className: string): string {
  const svg = raw
    .replace(/<title[^>]*>[\s\S]*?<\/title>/g, '')
    .replace(/<desc[^>]*>[\s\S]*?<\/desc>/g, '')
    .replace(/\s(role|aria-labelledby)="[^"]*"/g, '')
    .replace('<svg ', `<svg class="${className}" aria-hidden="true" focusable="false" `);
  if (/\sid="/.test(svg)) throw new Error('inlineDecorativeSvg: inline copy still has ids');
  return svg;
}
