# TASK-S03 — Design accents: drafting details, big statement, self-drawing hero

**Status:** Ready · **Date:** 2026-12-02 · **Owner:** Erik · **Executor:** Claude Code, in `~/Projects/sherpartners-site`
**Branch:** `feat/s03-design` · **Report:** `docs/reports/S03-report.md`

**Order:** do this **after TASK-S02**. If the S02 PR is merged, branch from `main`. If not, branch from `feat/s02-content` and open the PR against that branch (say so in the PR).

## 0. Why

The live page is correct but flat: every section has the same rhythm (heading, text, cards on a light background). The dark assessment band showed that breaking the rhythm helps. These three changes add character from the brand's own visual language (an architect's drawing) without new colours, new images or extra JavaScript.

**Do not change:** copy (except the new section labels below), colours, fonts, layout grid, illustrations' content, the single dark band, the blue accent's role (CTAs + one highlighted line). **No new dependencies.**

## 1. Drafting-sheet details

### 1a. Section labels

Add a small label above each section's `h2`: a short hairline, then the number and name in the mono font.

```
——  02 · Probleem
```

- Style: IBM Plex Mono, 13 px, `letter-spacing: 0.04em`, colour `--color-muted` (on the dark band, the band's muted grey). The hairline is 24 px wide, 1 px, same colour, vertically centred, 12 px gap.
- Numbering starts at 01 for the first section after the hero. The hero has no label.
- Add the labels to the dictionaries (`sectionLabels`), not hard-coded. Numbers are generated from the order.
- On the assessment band, the label goes above the existing eyebrow ("TASULINE ISESEISEV TEENUS"); keep both.
- The labels are decorative: `aria-hidden="true"` (the `h2` already names the section).

| # | ET | EN |
|---|---|---|
| 01 | Probleem | Problem |
| 02 | Lähenemine | Approach |
| 03 | Teenused | Services |
| 04 | Hindamisteenus | Assessment |
| 05 | Tööviis | How we work |
| 06 | Näited | Examples |
| 07 | Miks meie | Why us |
| 08 | Kontakt | Contact |

The process steps keep their own `01–04`. They are larger and inside the section, so the two do not clash. Check this visually and report it.

### 1b. Corner ticks on cards

The light cards (services, approach, examples) get drafting-sheet corner marks: an L-shaped tick in each of the four corners, 10 px arms, 1 px, colour `--color-text` at ~35 % opacity. They sit on the card's corners, over the existing 1 px border.

- Pure CSS (for example layered `linear-gradient` backgrounds, or `::before`/`::after` with gradients). No extra markup, no images.
- Not on the dark band. Not on buttons.

### 1c. One dimension line

Add one decorative dimension line: a horizontal 1 px hairline with short perpendicular end ticks (8 px), in `--color-line`. Place it in the Problem section, directly above the big statement (§2). Use it full content width on desktop and hide it under 640 px. `aria-hidden="true"`. Pure CSS or a tiny inline SVG.

## 2. Problem section: big statement

Turn the tagline "Vähendame rutiini, mitte inimeste väärtust." / "We reduce routine work, not the value of people." from the small mono line into the section's closing statement:

- Own full-width row under the two existing columns, after the dimension line (§1c).
- Primary sans font, weight 600, `font-size: clamp(32px, 5.2vw, 68px)`, `line-height: 1.05`, `letter-spacing: -0.025em`, colour `--color-text`. **No accent colour.**
- Generous space: about 72 px above and 16 px below on desktop, 40 px / 8 px on mobile.
- Semantics: a `<p>` (not a heading). The heading order does not change.
- At 360 px it must wrap without overflow (Estonian has long words). At 1440 px it should take one or two lines.

## 3. Hero illustration draws itself (once)

The hero SVG is drawn on page load, once, about 1.6 s in total, like a pencil going over paper. Then it stays still.

- **Inline** `public/illustrations/hero.svg` in the Hero component (CSS cannot animate the strokes of an `<img>`). Keep the original file in `public/` for OG and other uses. On the `<svg>`, add `role="img"` and `aria-label` from the locale's `hero.imageAlt`, and keep the `viewBox` and an explicit aspect ratio so the layout does not shift.
- **CSS only, no JS.** Use `pathLength="1"` on the solid-stroke shapes, then animate `stroke-dashoffset` from 1 to 0.
  - Grid and construction lines (the dashed `#BDBEB8` ones): they already use `stroke-dasharray`, so fade them in instead (opacity 0 → 1, 0–0.5 s).
  - Blocks (polygons with `#2B2E33` stroke): draw the strokes from 0.2 s to 1.2 s with a small stagger (back to front). Their fills fade in right after their own stroke, about 0.2 s each.
  - Blue accent (the `#315CEB` polyline, circles and highlighted block): last, from 1.2 s to 1.6 s.
- `animation-fill-mode: both` so nothing flashes. **`@media (prefers-reduced-motion: reduce)`: no animation, final state shown at once.**
- The pencil filter (`feTurbulence` / `feDisplacementMap`) stays. If the animation stutters on a mid-range phone because of the filter, keep the animation and say so in the report; do not remove the filter silently.
- No other element on the page animates.

## 4. Checks

- `astro check`, `astro build`, CI green.
- Screenshots at 390 px and 1440 px: hero (after the animation ends), the Problem section with the big statement, and one services card showing the corner ticks. Do this in both ET and EN.
- A short screen recording or a frame sequence (3–4 frames) of the hero animation, if your tooling allows.
- With reduced motion turned on (emulated): the hero shows the full drawing immediately.
- No horizontal scroll at 360 px. The hero primary CTA is still in the first screen at 390×844.
- No layout shift from the inlined SVG (report the CLS if you can measure it; otherwise say how you checked).
- Contrast: section labels on the light and dark backgrounds meet AA for small text (4.5:1). If `--color-muted` fails on the dark band, use the band's existing light grey.

## 5. Git and delivery

- Commits in English. Push, open a PR, **do not merge**. Erik reviews first.
- In `docs/reports/S03-report.md`: what changed, screenshots, the animation timing as built, any deviations, and anything that did not work as specified.
