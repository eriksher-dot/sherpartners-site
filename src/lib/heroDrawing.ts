/**
 * Builds the inline hero SVG with per-element timing for the one-off
 * "pencil draws the sheet" animation (TASK-S03 §3). The source file in
 * public/illustrations/hero.svg stays untouched; this runs at build time.
 *
 * Timing (seconds):
 *   grid + construction lines  fade in 0.0–0.5
 *   blocks (13, back to front) strokes 0.2–1.2, staggered 0.05 s; each fill
 *                              fades in for 0.2 s right after its own stroke
 *   blue accent                polylines + highlighted top 1.2–1.6, dots fade 1.4–1.6
 * The CSS lives in Hero.astro and only applies under prefers-reduced-motion: no-preference.
 *
 * Element detection reads one specific attribute per rule, never "the colour
 * anywhere": after the S04 recolour, Technical Grey #C9D1D6 is both the
 * construction-line stroke and the right-face fill.
 *   grid   = has stroke-dasharray
 *   dot    = <circle>
 *   accent = stroke attribute is Steel Blue
 *   block  = starts at each polygon whose fill attribute is the left-face colour
 */
import raw from '../../public/illustrations/hero.svg?raw';

const BLOCK_START = 0.2;
const BLOCK_STAGGER = 0.05;
const BLOCK_DRAW = 0.4;
const ACCENT_START = 1.2;
const ACCENT_DRAW = 0.4;
const DOT_START = 1.4;

const ACCENT_STROKE = '#4A7A8C'; // Steel Blue
const LEFT_FACE_FILL = '#F5F4EF'; // Architectural White, first face of each block
const EXPECTED = { grid: 19, blocks: 13 };

/** Value of exactly this attribute (not e.g. stroke-width), or undefined. */
const attr = (attrs: string, name: string) =>
  new RegExp(`(?:^|\\s)${name}="([^"]+)"`).exec(attrs)?.[1]?.toUpperCase();

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const fmt = (n: number) => `${Math.round(n * 1000) / 1000}s`;

export function buildHeroSvg(label: string): string {
  let svg = raw
    // Defensive: the C2PA manifest was removed from the source in S04 (stale after the recolour).
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/\s*xmlns:c2pa="[^"]*"/, '')
    .replace(
      /<svg ([^>]*?)aria-hidden="true"/,
      `<svg $1class="hero-drawing" width="496" height="298" role="img" aria-label="${escapeAttr(label)}"`,
    );

  let block = -1;
  let grid = 0;
  svg = svg.replace(/<(polyline|polygon|circle) ([^>]*?)>/g, (_m, tag: string, attrs: string) => {
    const stroke = attr(attrs, 'stroke');
    const fill = attr(attrs, 'fill');
    const dashed = attr(attrs, 'stroke-dasharray') !== undefined;

    let cls: string;
    let draw = 0;
    let fillAt = 0;
    if (dashed) {
      cls = 'hd-grid';
      grid += 1;
    } else if (tag === 'circle') {
      cls = 'hd-dot';
      draw = DOT_START;
    } else if (stroke === ACCENT_STROKE) {
      cls = 'hd-line';
      draw = ACCENT_START;
      fillAt = ACCENT_START + ACCENT_DRAW;
    } else {
      // Each block starts with its left side face; hatch lines and the other
      // faces that follow belong to the same block.
      if (tag === 'polygon' && fill === LEFT_FACE_FILL) block += 1;
      cls = 'hd-line';
      draw = BLOCK_START + Math.max(block, 0) * BLOCK_STAGGER;
      fillAt = draw + BLOCK_DRAW;
    }

    const style =
      cls === 'hd-grid'
        ? ''
        : cls === 'hd-dot'
          ? ` style="--d:${fmt(draw)}"`
          : ` pathLength="1" style="--d:${fmt(draw)};--f:${fmt(fillAt)};--dur:${fmt(
              stroke === ACCENT_STROKE ? ACCENT_DRAW : BLOCK_DRAW,
            )}"`;
    return `<${tag} class="${cls}"${style} ${attrs}>`;
  });

  // Fail the build rather than ship a mistimed drawing if the source SVG changes.
  if (grid !== EXPECTED.grid || block + 1 !== EXPECTED.blocks) {
    throw new Error(`heroDrawing: expected ${EXPECTED.grid} grid lines and ${EXPECTED.blocks} blocks, got ${grid} and ${block + 1}`);
  }

  return svg;
}
