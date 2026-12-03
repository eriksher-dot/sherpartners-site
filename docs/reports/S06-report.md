# S06 report: stronger use of the brand system (W-21)

**Task:** `docs/tasks/TASK-S06.md` · **Branch:** `feat/s06-brand-system` · **Date:** 2026-12-03 (all times Tallinn time)
**Scope:** S05 candidates 1 + 2 + 3: section modules 01–08, dark Graphite footer, Technical Grey band on Approach. No copy changes.

## Owner clarifications applied (Erik, 2026-12-03, at "go")

1. `SectionHead` takes one prop `tone: 'light' | 'grey' | 'dark'` instead of separate `dark` / `onGrey` switches. It passes the tone to `SectionLabel` (grey → `--color-text-2`, dark → `--color-dark-muted`) and to the module (dark → `tile`).
2. Manrope 800: latin subset only, no preload (the numbers are not in the first screen). See "Font" below.
3. The dark footer is checked on the privacy pages (ET/EN) and on 404, not only on the landing pages. See "Open issues": 404 has no footer.
4. Problem (white) next to Approach (grey): no doubled border and no 1 px light stripe. See "Band edges".

## Files changed

| File | Change |
|---|---|
| `public/brand/modules/dynamic_05.svg` … `dynamic_08.svg` | New, derived from `dynamic_04.svg` (number only) |
| `src/components/brand/SectionModule.astro` | New: replaces `ProcessModule.astro`; `number` 1–8, `tile`, 80 px high |
| `src/components/brand/ProcessModule.astro` | Deleted (no importers left) |
| `src/components/SectionHead.astro` | New: shared section head (module + label + slot), number from `sectionOrder`, `tone` |
| `src/components/SectionLabel.astro` | Number removed; `dark` prop replaced by `tone` |
| `src/components/sections/*.astro` (8 files) | Head markup uses `SectionHead`; head classes keep only sizing |
| `src/components/sections/Process.astro` | Step modules replaced by large Steel Blue numbers |
| `src/components/sections/Approach.astro` | Full-width `.band-grey` wrapper; content stays in `.container` |
| `src/styles/global.css` | `.band-grey` (Technical Grey token, no new hex) |
| `src/components/brand/Logo.astro` | `variant: 'color' \| 'mono-white'` (default `color`) |
| `src/components/SiteFooter.astro` | Graphite band, mono-white logo, dark tokens, dark focus ring, 48 px padding, no top border |
| `src/layouts/BaseLayout.astro` | Dropped the unused `latin-ext-800` import (see "Font") |
| `docs/reports/S06-report.md`, `docs/reports/s06/` | This report, 6 screenshots (686 KB) |

Also on this branch: `docs: add CLAUDE.md, decisions copy and TASK-S06` and a fix to the S04 report (PR #4 merged 2026-12-03 00:37, deployed 01:02, verified on sherpartners.ee).

## Module derivation (§2a)

`dynamic_01.svg` vs `dynamic_04.svg` differ only in `<title>`, `<desc>` and the `<text>` number, so the package's derivation is "number only". 05–08 were made with `sed` from `dynamic_04.svg`, changing only those three places and appending to `<desc>`: "Derived in the repo from dynamic_04 (number only), TASK-S06."

`dynamic_04.svg` vs `dynamic_05.svg`:

```diff
2,3c2,3
< <title id="title">SherPartners dynamic module 04</title>
< <desc id="desc">Approved SherPartners S-symbol v1.0 with the dynamic marker 04 placed on the central light plane. The S geometry is unchanged.</desc>
---
> <title id="title">SherPartners dynamic module 05</title>
> <desc id="desc">Approved SherPartners S-symbol v1.0 with the dynamic marker 05 placed on the central light plane. The S geometry is unchanged. Derived in the repo from dynamic_04 (number only), TASK-S06.</desc>
10c10
< <text x="86" y="129" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-size="33" font-weight="700" fill="#1F2A35" letter-spacing="0">04</text>
---
> <text x="86" y="129" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-size="33" font-weight="700" fill="#1F2A35" letter-spacing="0">05</text>
```

**Symbol integrity:** the `<g stroke-linejoin="round">…</g>` group, extracted with `sed -n '/<g /,/<\/g>/p'`, compared with `cmp` against `dynamic_04.svg`: identical for 05, 06, 07 and 08. SHA-256 (first 16 hex) of the group is `d4ea635071f7e271` in all five files.

## Section head (§2c)

`SectionHead.astro` renders a wrapping flex row (`gap: 20px 24px`, `align-items: flex-start`): `SectionModule` (`flex: none`) and a text block (`flex: 1 1 280px; min-width: 0`) holding the label and the slot (heading plus any intro text). The number is `sectionOrder.indexOf(section) + 1`, computed only here.

Each section keeps its own wrapper element (`.head`, `.intro`, `.text`) around `SectionHead` for sizing (flex basis, max-width, margin). The plan had the section pass `class` to `SectionHead`. A test build showed that Astro's attribute-scoped styles do not reach a child component's root (`.head[data-astro-cid-…]` did not match), so the wrapper stays where it was and only its `display/flex-direction/gap` moved into `SectionHead`. Examples and Why keep their 12 px text gap through `--head-gap: 12px`.

**Measured** (bounding boxes of `svg.module` and `.section-label`, ET and EN):

| Width | Modules 01–08 | Height |
|---|---|---|
| 320, 360, 390 | above the label, all eight | 80 px |
| 1024, 1440 | left of the label, top-aligned, all eight | 80 px |

Module 04 on the Graphite band sits on its Architectural White tile. The **tile** is top-aligned with the label; the SVG inside is 8 px lower (tile padding), so the tile box is 96 px high.

## Process numbers (§2e)

"01"–"04" in a `<span aria-hidden="true">`, Manrope 800, 64 px, `line-height: 1`, `letter-spacing: -0.03em`, `--color-accent`, 8 px above the step title. Measured: weight 800, 64 px, `rgb(74, 122, 140)`, `document.fonts.check('800 64px Manrope')` true. Step hairlines unchanged (04 stays Steel Blue).

**Font:** `latin-800` and `latin-ext-800` were already imported since S04 but nothing used weight 800, so neither file was downloaded. Now the numbers use it. In line with the owner's clarification (latin only), the `latin-ext-800` import is removed. The numbers are digits only, and a browser check confirms that the four step numbers are the only elements with a computed weight ≥ 800. No preload was added. Chrome downloads the font for any text in the DOM, not only for text in the viewport, so `manrope-latin-800-normal.woff2` (13.6 KB) is fetched on load without scrolling. It is not preloaded, does not block rendering, and CLS stays 0. Before this change, `latin-ext-800` was downloaded as well; it no longer is.

## Dark footer (§3)

Measured on `/et/` at 1440: background `rgb(31, 42, 53)`, top border 0, padding 48 px, logo fill `#FFFFFF` (mono-white compact lockup, at header size: see below), positioning line and links `--color-dark-text-2`, copyright `--color-dark-muted`, hover `--color-dark-text` plus the global thicker underline. Focus ring on a footer link (keyboard): `rgb(245, 244, 239) solid 3px`. The visually hidden "SherPartners · " stays.

Footer logo 36 → 48/40 px (W-17 updated 2026-12-03).

Header and footer share one token, `--logo-h` in `tokens.css`: 48 px, and 40 px in the existing `max-width: 640px` block, which is the header's former breakpoint. `SiteHeader` and `SiteFooter` both use `height: var(--logo-h)`, so the two cannot drift apart. Measured header and footer logo heights (ET, EN, privacy ET/EN): 40 px at 320, 390 and 640 px, and 48 px at 641 and 1440 px. No horizontal scroll and no footer element outside the container at any of these widths. The full §5 browser checks were re-run after the change (scroll, CLS 0, hero CTA, ids, external requests, console) and all pass. The footer screenshot was replaced.

The footer is present and dark on `/et/`, `/en/`, `/et/privaatsus/` and `/en/privacy/`, with no horizontal scroll at any tested width. **`/404.html` has no footer**: see "Open issues".

## Grey band and band edges (§4)

Approach is wrapped in `<section class="band-grey">` (`background: var(--sp-technical-grey)`); content stays in `.container`. Section label on grey: `rgb(74, 82, 90)` = `--color-text-2`. Cards stay white with ticks.

**Edges.** Problem (`.band-white`) has a 1 px bottom border in `--color-line` = Technical Grey, the same colour as the band, so it merges into the band: no doubled line. Pixel columns sampled across both band edges (ET and EN; 390 px at 1×, 2×, 3×; 1440 px at 1×, 2×):

- top edge: only `(255,255,255)` → `(201,209,214)`, no intermediate or lighter row;
- bottom edge: only `(201,209,214)` → `(245,244,239)` (page background before Services).

No 1 px light stripe, no doubled border. The Process/Examples band order is unchanged; the footer starts directly after the Contact section's padding.

## Contrast (new or changed pairs)

| Pair | Colours | Ratio | Requirement |
|---|---|---|---|
| Grey band: section label `--color-text-2` | #4A525A on #C9D1D6 | 5.13:1 | 4.5 ✓ |
| Grey band: body `--color-text-2` | #4A525A on #C9D1D6 | 5.13:1 | 4.5 ✓ |
| Grey band: heading `--color-text` | #1F2A35 on #C9D1D6 | 9.42:1 | 4.5 ✓ |
| Grey band: `--color-muted` (**not used**) | #5F676D on #C9D1D6 | 3.72:1 | fails, hence `text-2` |
| Grey band: card text on white | #1F2A35 on #FFFFFF | 14.57:1 | 4.5 ✓ |
| Grey band: focus ring Steel Blue (non-text; no interactive elements today) | #4A7A8C on #C9D1D6 | 3.05:1 | 3 ✓ |
| Footer: positioning line, links `--color-dark-text-2` | #E0E0DC on #1F2A35 | 11.01:1 | 4.5 ✓ |
| Footer: link hover `--color-dark-text` | #F5F4EF on #1F2A35 | 13.23:1 | 4.5 ✓ |
| Footer: copyright `--color-dark-muted` | #C0C2C0 on #1F2A35 | 8.13:1 | 4.5 ✓ |
| Footer: mono-white logo | #FFFFFF on #1F2A35 | 14.57:1 | 4.5 ✓ |
| Footer: focus ring (non-text) | #F5F4EF on #1F2A35 | 13.23:1 | 3 ✓ |
| Process numbers, Steel Blue, 64 px / 800 (large text) | #4A7A8C on #F5F4EF | 4.28:1 | 3 ✓ (large text; not body-size, W-16 not breached) |
| Module number on its grey plane (package artwork) | #1F2A35 on #C9D1D6 | 9.42:1 | 4.5 ✓ |
| Module 04 tile vs Graphite band (non-text) | #F5F4EF on #1F2A35 | 13.23:1 | 3 ✓ |
| Assessment label `--color-dark-muted` (unchanged) | #C0C2C0 on #1F2A35 | 8.13:1 | 4.5 ✓ |

Ratios computed with the WCAG 2.x relative-luminance formula.

## Checks (§5)

Run locally on 2026-12-03 against `astro preview` of the production build, in Chrome via `playwright-core`. The script lived outside the repo; nothing was added to `package.json`.

| Check | Result |
|---|---|
| `npm run check` | 0 errors, 0 warnings, 0 hints |
| `npm run build` | all pages, 0 warnings |
| CI on the PR | **success** on `f11e621` ([run 47059846810](https://github.com/eriksher-dot/sherpartners-site/actions/runs/47059846810)) |
| AA contrast | table above, all pass |
| Horizontal scroll | 0 on `/et/`, `/en/`, `/et/privaatsus/`, `/en/privacy/`, `/404.html` at 320, 360, 390, 1024, 1440 |
| Module position | left at 1024/1440, above at 320/360/390 (ET, EN) |
| Module height | 80 px at every tested width |
| Hero CTA | in the first screen at 390×844 and 1440×900 (ET, EN) |
| CLS | 0.0000 on `/et/` and `/en/` at 390×844 and 1440×900 |
| Duplicate ids | none (all five pages, all widths) |
| External requests | none |
| Console errors | none |
| Symbol integrity | `cmp` identical, see "Module derivation" |
| ™ / ® | none in `src/` or `dist/` |

## Screenshots (`docs/reports/s06/`, 686 KB total, 64-colour PNG)

- [ET full page, 1440 (scaled 50 %)](s06/s06-et-1440-full.png)
- [ET full page, 390 (scaled 75 %)](s06/s06-et-390-full.png)
- [Section head at 360 (Approach, grey band): module above the label](s06/s06-et-360-section-head.png)
- [Dark footer, 1440, logo 48 px](s06/s06-et-1440-footer.png)
- [Grey band, 1440](s06/s06-et-1440-grey-band.png)
- [Process numbers, 1440](s06/s06-et-1440-process-numbers.png)

Screenshots use `prefers-reduced-motion: reduce` (hero in its end state) and were taken after scrolling once so the lazy service illustrations are loaded.

## Deviations

1. **Head sizing wrapper:** the plan had `SectionHead` take a `class` prop. Astro's scoped styles don't reach a child component's root, so each section keeps its own wrapper element around `SectionHead`. The result is the same; there is no global CSS override.
2. **`latin-ext-800` import removed** from `BaseLayout.astro` (owner clarification 2: 800 latin only). Nothing needs it.
3. **Footer on 404:** not added (see below).

## Open issues

1. **`404.astro` has no footer.** It is a standalone, bilingual page that doesn't use `BaseLayout` or `SiteFooter`, so there was no footer to darken. TASK-S06 §3 lists 404 among the footer pages. Adding one would mean choosing a locale for a bilingual page and loading the logo and footer there, which is a layout change outside this task's three items. **Erik to decide:** leave 404 without a footer, or add one in a follow-up.
   - **Decided 2026-12-03: 404 stays without a footer (standalone bilingual page).**
2. `SectionLabel` still exists as its own component but is now used only by `SectionHead`. It is kept separate because it is small and has its own tone styles.

## Delivery

- Branch `feat/s06-brand-system`, PR [#5](https://github.com/eriksher-dot/sherpartners-site/pull/5) against `main`.
- **PR #5 merged 2026-12-03 10:04, deployed 10:05 ([run 47063280361](https://github.com/eriksher-dot/sherpartners-site/actions/runs/47063280361)), live ET/EN verified at 1440 and 390 px.** (Tallinn time.)
