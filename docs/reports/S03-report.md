# S03 report — Design accents

**Date:** 2026-12-02 · **Task:** `docs/tasks/TASK-S03.md` · **Branch:** `feat/s03-design` (from `main`; S02 was already merged) · **Status:** built and tested locally; PR open, **not merged**.

## 1. What changed

| Area | Change | Files |
|---|---|---|
| Section labels | A hairline plus a mono label above every section's `h2`, e.g. `—— 02 · Lähenemine`. The labels sit in the dictionaries (`sectionLabels`). The numbers come from `sectionOrder` in `config.ts`, numbered 01–08, Problem to Contact. The hero has no label. The labels are `aria-hidden`. On the dark band the label sits above the existing eyebrow. | `SectionLabel.astro`, `config.ts`, `i18n/*` |
| Corner ticks | L-shaped 10 px × 1 px marks in all four corners of the services cards, approach cards and example cards. They use `rgb(23 25 28 / .35)`, drawn by one `::before` with layered gradients on top of the border. Each card got only a `ticks` class; there is no extra markup. They are not used on the dark band or on buttons. | `global.css` (`.ticks`) |
| Dimension line | A 1 px hairline in `--color-line` with 8 px end ticks, full content width, above the statement in Problem. It is `aria-hidden` and hidden below 640 px. Pure CSS. | `Problem.astro` |
| Big statement | The Problem tagline is now a full-width closing `<p>`: sans 600, `clamp(32px, 5.2vw, 68px)`, line-height 1.05, `--color-text`, no accent. The heading order is unchanged. | `Problem.astro` |
| Self-drawing hero | The hero SVG is inlined at build time with `role="img"`, a locale `aria-label`, `width`/`height` and `aspect-ratio`. It draws itself once with CSS only. The original `public/illustrations/hero.svg` is unchanged. | `lib/heroDrawing.ts`, `Hero.astro` |

No new dependencies, colours, fonts or copy beyond the labels. No JavaScript was added.

## 2. Hero animation as built

| Layer | Elements | Animation | Time |
|---|---|---|---|
| Grid and construction lines (`#BDBEB8`, dashed) | 19 | opacity 0 → 1 | 0.0–0.5 s |
| Blocks (`#2B2E33` faces + hatch lines) | 13 blocks, 58 shapes | `stroke-dashoffset` 1 → 0 with `pathLength="1"`. Each block takes 0.4 s; the blocks start 0.05 s apart, back to front in document order. | starts 0.20 … 0.80 s, ends 0.60 … 1.20 s |
| Block fills | same | `fill-opacity` 0 → 1 for 0.2 s, starting when the block's own stroke ends | 0.60 … 1.40 s |
| Blue accent: 2 polylines + highlighted block top (`#315CEB`) | 3 | stroke draw 0.4 s, then fill | 1.20–1.60 s |
| Blue dots | 3 | opacity 0 → 1 | 1.40–1.60 s |

- **Total: 1.6 s, runs once.** All animations use `fill-mode: both`. The stroke-opacity is held at 0 for the first 1 % of each draw so the round line caps don't show as dots before drawing starts.
- **Reduced motion:** all animation CSS is inside `@media (prefers-reduced-motion: no-preference)`, so with `reduce` the original static drawing renders as it is. Tested with emulated `prefers-reduced-motion: reduce`: 0 animations, and no hidden strokes or fills at t ≈ 0 (`s03-reduced-motion-t0.png`).
- **Nothing else animates.** At page start there are 144 running animations (61 × 2 + 19 + 3), all inside `.hero-drawing`. There are 0 elsewhere.
- **Pencil filter** (`feTurbulence` / `feDisplacementMap`) is kept.
- **Frames:** `s03-hero-animation-frames.png` has 6 frames captured with CDP playback slowed 10×. They show the grid, then the platform and first blocks, then all blocks, then the accent, then the final drawing.

### Smoothness (simulated, not a real phone)

`requestAnimationFrame` intervals from page load to 2.5 s, headless Chrome on this Intel MacBook:

| Setting | p95 frame | Longest frame | Frames > 50 ms |
|---|---|---|---|
| 1440 px, CPU ×1 | 16.7 ms | 33 ms | 0 |
| 390 px @3×, CPU ×4 | 16.7 ms | 233 ms | 3 |
| 390 px @3×, CPU ×6 | 16.7 ms | 200 ms | 1 |

The p95 stays at 60 fps even when throttled. The few long frames under throttling may come from page load (font and CSS parsing) as much as from the filter; this measurement cannot tell them apart. **This was not verified on a real mid-range phone.** If it stutters there, the agreed fallback is to keep the animation and report it, not to drop the filter.

## 3. Checks

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints (31 files) |
| `astro build` | OK |
| PR CI (#3) | **pass** (26 s): npm ci, astro check, astro build, plaintext-email check |
| Console / network | No errors and no 4xx responses (ET, EN) |
| CLS | **0** on `/et/` and `/en/`, at 390×844 and at 1440×900 (`PerformanceObserver` `layout-shift`, buffered). The inline SVG has `width`/`height` attributes and `aspect-ratio: 496 / 298`. At 390 px it renders at 350 × 210 px. |
| Horizontal scroll at 360 px | None (ET, EN) |
| Statement wrapping | At 360 px it wraps without overflow. At 1440 px it takes 2 lines (ET and EN) |
| Hero CTA at 390×844 | Bottom edge at 686 px (ET) and 659 px (EN), unchanged from S02; inside the first screen |
| Page height at 390 px | ET 11 305 → 11 614 px, EN 11 211 → 11 553 px (the labels and the statement add about 310–340 px) |
| Label contrast | `--color-muted` #666B73 on #F7F7F4 is 5.00 and on white 5.36. On the dark band, #666B73 would be 3.28 (fails), so the band's own grey #B4B7BC is used: **8.76** |
| Heading order | Unchanged: one `h1`, section `h2`, card/step `h3`. The labels and statement are `<p>` |

### Screenshots (`docs/reports/s03/`)

- Hero after the animation: `s03-et-hero-390.png`, `s03-et-hero-1440.png`, `s03-en-hero-390.png`, `s03-en-hero-1440.png`
- Problem with dimension line and statement: `s03-et-problem-390.png`, `s03-et-problem-1440.png`, `s03-en-problem-390.png`, `s03-en-problem-1440.png`
- Corner ticks: `s03-et-card-390.png`, `s03-en-card-390.png`, `s03-et-services-1440.png`, `s03-en-services-1440.png`
- Labels next to the step numbers, and on the dark band: `s03-et-process-1440.png`, `s03-et-assessment-1440.png`
- Animation: `s03-hero-animation-frames.png`, `s03-reduced-motion-t0.png`

## 4. Deviations and observations

1. **Process label vs step numbers.** The task assumed the step numbers are "larger". In fact they are 14 px mono and the label is 13 px, so they are about the same size. They still read as different things. The label has the hairline and the section name, sits above the `h2`, and uses `05 · Tööviis`. The step numbers sit under the black step rules, below the heading. I don't see a clash at 1440 px or on mobile (`s03-et-process-1440.png`). Nothing was changed.
2. **Inline SVG without the C2PA metadata.** The inline copy drops the `<metadata>` provenance manifest and the `xmlns:c2pa` namespace, about 8 KB of base64. The file in `public/illustrations/hero.svg` keeps them. The HTML for `/et/` grows from about 24 KB to 44 KB uncompressed: the 14 KB SVG plus the per-element timing attributes. The SVG no longer needs a separate request.
3. **Statement spacing.** The statement row follows the existing 56 px column gap. A 16 px margin and the 8 px dimension line come before it, and the statement starts 24 px below the line. That puts the dimension line about 72 px under the columns. On mobile the gap is 32 + 8 = 40 px, and the bottom margin is 16 px on desktop, 8 px on mobile. The 72 px is measured to the dimension line rather than to the text, so the text sits about 32 px lower than a literal reading of the spec.
4. **Block grouping** in the animation follows the SVG's document order: each block starts at its left face (`#EFEFEA`). The highlighted block's blue top is drawn in the accent phase, after its grey side faces.

## 5. Did not work as specified / not done

- No real-device test of the animation (§2).
- No screen recording. A frame sequence is provided instead.
- Lighthouse not run (as in S01/S02).
