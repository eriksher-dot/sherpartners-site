# S04 report — Brand identity v1.0

**Task:** [TASK-S04](../tasks/TASK-S04.md) · **Branch:** `feat/s04-brand` (from `origin/main` after PR #3) · **Date:** 2026-12-02

**Source package used:** `~/Documents/SherPartners_Website_Brand_Package_v1.0/` (exact name as in the task). I read `README.md` and `docs/Brand_Identity_Guidelines_v1.0.pdf`. I did not use `Website_Brief_ET_EN.md` or `Strategy_Playbook_ET_EN.md`. Nothing from the package's `docs/` or `reference/` is in the repo.

## Owner decisions (2026-12-03, after first review)

1. **§2a compact lockup: confirmed.** See [s04-lockup-compare.png](s04/s04-lockup-compare.png).
   - The symbol group is byte-identical to the original.
   - The wordmark `<text>` is identical except `y` (91 → 128.7). The descriptor line is removed.
   - The viewBox is cropped to `7 0 580 216`.
2. **Logo sizes changed from the task's 36 / 30 / 28 px** to **header 48 px desktop / 40 px mobile, footer 36 px**, so the wordmark is legible (about 12.9 / 10.7 / 9.7 px font size).
   - The hero CTA is still in the first screen at 390×844: its bottom is at 679 px (ET) and 670 px (EN).
3. **§9 dark-tab favicon: accepted as is.** On dark tab bars (`#35363A` / `#202124`) the Graphite facets almost disappear.
   - See [s04-favicon-tabs.png](s04/s04-favicon-tabs.png). This is simulated: the favicon is rendered on the tab-bar colours, because real browser chrome cannot be screenshotted headless.
4. **§5 construction lines: accepted as is.** `#C9D1D6` on `#F5F4EF` is 1.40:1. They are fainter but visible. See [s04-illustrations.png](s04/s04-illustrations.png).
5. **C2PA provenance records removed** from the five recoloured SVGs. Their content hashes were stale after the recolour. `<metadata>` and `xmlns:c2pa` were stripped; the drawings are unchanged, and the files went from about 12–22 KB to 4–14 KB.

## Remaining note

**CLS under slow fonts.** On normal loads CLS is **0** on all pages and sizes.
- With font files artificially delayed by 600 ms, ET at 390 px still has 0.014–0.022 (one hero line rewraps). EN and 1440 px stay at 0.
- That is well below the 0.1 "good" threshold. Details under Checks.

## Files changed

| Area | Files |
|---|---|
| Tokens, global CSS | `src/styles/tokens.css` (new palette and roles, Manrope), `src/styles/global.css` (`.mono` → `.label`, link hover, button hover/active, tick colour, metric-matched `Manrope Fallback` faces) |
| Fonts | `package.json`, `package-lock.json` (− `@fontsource/inter`, − `@fontsource/ibm-plex-mono`, + `@fontsource/manrope`); `src/layouts/BaseLayout.astro` (Manrope 400–800 latin + latin-ext, preload of the 4 latin woff2 files used above the fold, `theme-color`); `src/pages/404.astro` |
| Logo | **new** `src/components/brand/Logo.astro`, **new** `src/lib/inlineSvg.ts`; `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro` |
| Modules | **new** `src/components/brand/ProcessModule.astro`; `src/components/sections/Process.astro` |
| Label style | `src/components/SectionLabel.astro`, `sections/Hero.astro`, `sections/Assessment.astro`, `sections/Examples.astro`, `PrivacyPage.astro` (date: `.mono` removed, normal case) |
| Hero animation | `src/lib/heroDrawing.ts` (attribute-specific detection, see below) |
| Illustrations | `public/illustrations/*.svg` (5 files: colours only; stale C2PA `<metadata>` removed) |
| Copy (§6) | `src/content/i18n/en.ts`: hero eyebrow and footer positioning → "Business & Technology Efficiency Partner" |
| Redirect page | `src/pages/index.astro` (inline colours) |
| Favicons | `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, **new** `public/favicon-192.png`, `public/favicon-512.png` |
| Brand assets | **new** `public/brand/` (see below) |

## Assets used (package → repo)

Package root `P = ~/Documents/SherPartners_Website_Brand_Package_v1.0/brand/assets`.

| Package | Repo | Note |
|---|---|---|
| `P/logo/svg/sherpartners_logo_horizontal_color.svg` | `public/brand/` (same name) | unchanged copy |
| `P/logo/svg/sherpartners_logo_horizontal_mono_dark.svg` | `public/brand/` | unchanged |
| `P/logo/svg/sherpartners_logo_horizontal_mono_white.svg` | `public/brand/` | unchanged |
| `P/logo/svg/sherpartners_logo_vertical_color.svg` | `public/brand/` | unchanged |
| horizontal_color (derived) | `public/brand/sherpartners_logo_compact_color.svg` | §2a derivation, inlined in header and footer |
| horizontal_mono_white (derived) | `public/brand/sherpartners_logo_compact_mono_white.svg` | same derivation, not used on the site yet |
| `P/dynamic-modules/svg/*.svg` (9 files) | `public/brand/modules/` | unchanged; only `dynamic_01`–`04` are used (inlined) |
| `P/favicons/favicon.svg` | `public/favicon.svg` | byte-identical |
| `P/favicons/favicon-16/32/48.png` | `public/favicon.ico` | multi-size ICO; each frame verified pixel-identical to its source PNG (no resampling) |
| `P/favicons/favicon-180.png` | `public/apple-touch-icon.png` | copy |
| `P/favicons/favicon-192.png`, `favicon-512.png` | `public/` | copy; no manifest |

## Logo (§2)

**Derivation of the compact lockup**, measured in Chrome with the self-hosted Manrope 700:
- Manrope cap height at size 58 = **41.76** units.
- The symbol spans y 11.9–203.8 after its transform, so its centre is 107.85.
- New baseline = 107.85 + 41.76 / 2 = **128.7** (was 91). x = 220 is unchanged.
- Ink bounds without the descriptor: x 19–574.75, y 11.75–204.0. The viewBox is `7 0 580 216`, a margin of about 12 units on each side.

**Inlining.**
- `Logo.astro` and `ProcessModule.astro` import the SVG files from `public/brand/` with `?raw`, so the inline copy cannot drift from the files.
- `inlineSvg.ts` changes only root attributes: it adds `aria-hidden="true"` and `focusable="false"` and removes `role`, `aria-labelledby`, `<title>` and `<desc>`. It fails the build if any `id` remains. A duplicate-id check on the built pages returned none.

**Accessible names.**
- The header link keeps `aria-label = a11y.homeLink`.
- In the footer, a visually hidden "SherPartners · " precedes the positioning line, so screen readers still hear the name.

**Rendered sizes** (owner decision 2026-12-03; heights only, widths follow from the viewBox):

| Place | Width | Size |
|---|---|---|
| Header, desktop | ≥ 641 px | 129 × 48 px |
| Header, mobile | ≤ 640 px | 107 × 40 px |
| Footer | all | 97 × 36 px |

**Font.** On the logo `<text>`, computed `font-family` is `Manrope, Arial, sans-serif` and weight is 700. `document.fonts.check('700 58px Manrope')` is true. See the screenshots: the shapes are Manrope (single-storey `a`, geometric `e`), not Arial.

**Note.** The `.svg` files opened standalone or used in `<img>` still fall back to Arial, as the README warns. An outlined export would be needed for that use.

## Palette and tokens (§3)

- **Secondary text** is Graphite mixed towards Architectural White: 10 % for the hero subtitle, 20 % for body copy, 30 % for labels and the footer. All of them pass AA on both `#F5F4EF` and `#FFFFFF`.
- **On the Graphite band**, text is Architectural White mixed towards Graphite (10 % and 25 %).
- **Steel Blue** is used only for the primary button background, the focus ring, step 04's line and the illustration accent. It is never used for text.
- **Links** stay Graphite with an underline. Hover thickens the underline (the old hover turned text blue).
- **Header and footer** link hover: Graphite.
- **Button hover/active:** Graphite background.
  - **Deviation:** on the Graphite band, a Graphite hover would make the button vanish. There the hover inverts instead: Architectural White background, Graphite text, 13.23:1.
- **Corner ticks:** `rgb(31 42 53 / 0.35)`, i.e. Graphite at 35 %.

### AA contrast table

| Pair | Text | Background | Ratio | Requirement | Result |
|---|---|---|---|---|---|
| Body/headings `--color-text` | `#1F2A35` | `#F5F4EF` | 13.23:1 | ≥ 4.5:1 | pass |
| Body/headings on cards | `#1F2A35` | `#FFFFFF` | 14.57:1 | ≥ 4.5:1 | pass |
| Hero subtitle `--color-text-strong-2` | `#343E48` | `#F5F4EF` | 9.89:1 | ≥ 4.5:1 | pass |
| Body copy `--color-text-2` | `#4A525A` | `#F5F4EF` | 7.21:1 | ≥ 4.5:1 | pass |
| Body copy on cards | `#4A525A` | `#FFFFFF` | 7.94:1 | ≥ 4.5:1 | pass |
| Labels, footer, ET \| EN `--color-muted` | `#5F676D` | `#F5F4EF` | 5.23:1 | ≥ 4.5:1 | pass |
| Labels on white band (Problem) | `#5F676D` | `#FFFFFF` | 5.76:1 | ≥ 4.5:1 | pass |
| Primary button | `#FFFFFF` | `#4A7A8C` | 4.72:1 | ≥ 4.5:1 | pass |
| Primary button hover/active | `#FFFFFF` | `#1F2A35` | 14.57:1 | ≥ 4.5:1 | pass |
| Skip link | `#F5F4EF` | `#1F2A35` | 13.23:1 | ≥ 4.5:1 | pass |
| Band: heading/text `--color-dark-text` | `#F5F4EF` | `#1F2A35` | 13.23:1 | ≥ 4.5:1 | pass |
| Band: sub-slogan | `#FFFFFF` | `#1F2A35` | 14.57:1 | ≥ 4.5:1 | pass |
| Band: body `--color-dark-text-2` | `#E0E0DC` | `#1F2A35` | 11.01:1 | ≥ 4.5:1 | pass |
| Band: label/eyebrow `--color-dark-muted` | `#C0C2C0` | `#1F2A35` | 8.13:1 | ≥ 4.5:1 | pass |
| Band: button | `#FFFFFF` | `#4A7A8C` | 4.72:1 | ≥ 4.5:1 | pass |
| Band: button hover (inverted) | `#1F2A35` | `#F5F4EF` | 13.23:1 | ≥ 4.5:1 | pass |
| Module number (in artwork) on Technical Grey | `#1F2A35` | `#C9D1D6` | 9.42:1 | ≥ 4.5:1 | pass |
| Focus ring Steel Blue vs page (non-text) | `#4A7A8C` | `#F5F4EF` | 4.28:1 | ≥ 3:1 | pass |
| Focus ring on band (`--color-dark-text`) | `#F5F4EF` | `#1F2A35` | 13.23:1 | ≥ 3:1 | pass |
| Steel Blue as text on page | `#4A7A8C` | `#F5F4EF` | 4.28:1 | ≥ 4.5:1 | fails, **not used** |
| Steel Blue on Graphite | `#4A7A8C` | `#1F2A35` | 3.09:1 | ≥ 4.5:1 | fails, **not used** |
| Separator `\|` (decorative, aria-hidden) | `#8A8F92` | `#F5F4EF` | 2.97:1 | — | decorative |
| Technical Grey lines (decorative) | `#C9D1D6` | `#F5F4EF` | 1.40:1 | — | decorative |

## Typography (§4)

- **Manrope only**, self-hosted through `@fontsource/manrope` at 400/500/600/700/800 (latin + latin-ext). Browsers download only the weights in use: 400, 500, 600 and 700 on the landing page. A test run showed no requests to any other host.
- **Inter and IBM Plex Mono are removed**: dependencies, imports and `--font-mono`. The `.mono` class is gone.
- **Label style `.label`**: Manrope 600, uppercase, 0.12em, 13 px, `--color-muted` (`--color-dark-muted` on the band).
  - Used for section labels, the hero eyebrow, the Assessment eyebrow, the Examples row labels and ET | EN (current language in 700).
  - **Per your note**, the Privacy page date stays in normal case. It lost `.mono` and keeps its 14 px muted style.
- **Type scale is unchanged.** No overflow:
  - no element with `scrollWidth > clientWidth` among headings, the statement, buttons and labels at 320, 360 and 1440 px
  - horizontal scroll is 0 at 320, 360, 390, 1024 and 1440 px, ET and EN
- **Process step numbers** `01–04` are replaced by the modules, so the old small mono number is gone.
- **CLS measure (addition):** a `Manrope Fallback` `@font-face` per weight, i.e. Arial with `size-adjust` 102.2 / 104.1 / 98.7 / 100.5 % and Manrope's ascent/descent. These values were measured in Chrome over the ET page text. Plus a preload of the four latin woff2 files. Without this, the swap from Arial to Manrope gave CLS 0.09 on ET at 1440 px.

## Illustrations (§5)

- **Colours replaced** exactly per the table, attribute values only: 5 files, 253 replacements. The geometry, the pencil filter and the `#FFFFFF` top faces are untouched.
- **The inline hero** is built from `public/illustrations/hero.svg` at build time, so it picked up the same colours.

**Hero animation detection (your note 1).**
- After the recolour, `#C9D1D6` is both the construction-line `stroke` and the right-face `fill`. `heroDrawing.ts` therefore reads one specific attribute per rule, using an anchored `(^|\s)name="…"` regex, so `stroke-width` and the like cannot match:
  - **grid:** has `stroke-dasharray`
  - **accent:** `stroke` = Steel Blue
  - **block start:** a polygon whose `fill` = `#F5F4EF`
- The build fails if the counts drift from 19 grid lines and 13 blocks.
- Re-checked after the C2PA removal and the logo resize; the classification is unchanged.
- Classes in the built HTML:

| Class | Elements |
|---|---|
| `hd-grid` | 19 dashed polylines with `stroke=#C9D1D6` |
| `hd-line`, in blocks | 13 right-face polygons with `fill=#C9D1D6`, 13 left faces, 12 white tops, 20 hatch lines |
| accent | 2 Steel Blue polylines and 1 highlighted top at 1.2 s |
| `hd-dot` | 3 dots at 1.4 s |

- Block start times: 0.20–0.80 s in steps of 0.05.
- **Frame sequence** ([s04-hero-frames.png](s04/s04-hero-frames.png), animations paused and seeked): at 0.1 s only the grid; 0.3–1.3 s blocks back to front; 1.3–1.5 s the Steel Blue accent; 2.0 s end state. Same phases as S03.
- **Reduced motion:** the CSS is unchanged (animations only under `prefers-reduced-motion: no-preference`).

## Process modules (§8)

- `dynamic_01`–`04` are inlined, `aria-hidden`, and have no ids. The order is carried by the existing `<ol>`.
- **80 px high at every tested width** (320, 360, 390, 1024, 1440), so above the 72 px minimum. All four have the same size and alignment.
- Each step keeps its top hairline. Step 04's line is Steel Blue.
- No other modules are used on the site.

## Favicons (§9)

- `favicon.svg`, `.ico` (16/32/48), `apple-touch-icon.png` (180), 192 and 512 are installed. The existing `<link>` tags already point to these paths.
- On light tab bars the symbol reads well. For dark tab bars, see open item 4.

## Checks (§10)

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints |
| `astro build` | 6 pages, no warnings |
| CI (PR #4) | **success**: [run 46986918496](https://github.com/eriksher-dot/sherpartners-site/actions/runs/46986918496) on `e0752ad`: `npm ci`, `astro check`, `astro build`, e-mail-not-in-plain-text check all green |
| Console errors, failed requests | none (ET, EN; headless Chrome) |
| External requests (Google Fonts etc.) | none |
| Hero CTA in first screen, 390×844 | CTA bottom at 679 px (ET), 670 px (EN) < 844 ✓ (with the 40 px mobile logo) |
| Horizontal scroll at 320 / 360 / 390 / 1024 / 1440 | 0 everywhere, ET and EN |
| Logo wordmark in Manrope | computed `Manrope, …` weight 700, font loaded ✓ |
| CLS, normal load (3 runs each) | **0** on ET/EN at 390×844 and 1440×900 |
| CLS, fonts delayed 600 ms (stress) | 0 except ET 390×844: 0.014–0.022 |
| Grep `#315CEB`, `#17191C`, `#F7F7F4`, other old greys, `Inter`, `IBM Plex`, `font-mono` in `src`, `public`, `package*.json`, `dist` | no matches (case-sensitive word match; earlier case-insensitive hits were "com*plex*ity" and "po*inter*-events") |
| Package `docs/`/`reference/` files in repo | none |
| ™ / ® | none |

## Screenshots (`docs/reports/s04/`)

Section composites (header, hero end state, Services, Assessment band, How we work, footer stacked, with grey gaps between them):
- ET: [360](s04/s04-et-360-sections.png) · [390](s04/s04-et-390-sections.png) · [1024](s04/s04-et-1024-sections.png) · [1440](s04/s04-et-1440-sections.png)
- EN: [360](s04/s04-en-360-sections.png) · [390](s04/s04-en-390-sections.png) · [1024](s04/s04-en-1024-sections.png) · [1440](s04/s04-en-1440-sections.png)

Other screenshots:
- **First screen at 390×844:** [ET](s04/s04-et-390x844-firstscreen.png) · [EN](s04/s04-en-390x844-firstscreen.png)
- **Problem statement at 320 px (ET):** [s04-et-320-problem.png](s04/s04-et-320-problem.png)
- **Lockup comparison:** [s04-lockup-compare.png](s04/s04-lockup-compare.png)
- **Hero frames:** [s04-hero-frames.png](s04/s04-hero-frames.png)
- **Illustrations:** [s04-illustrations.png](s04/s04-illustrations.png)
- **Favicon tab bars:** [s04-favicon-tabs.png](s04/s04-favicon-tabs.png)

The PNGs are quantised to 128 colours to keep the repo small (2.1 MB total).

## Deviations

1. **Dark-band button hover** inverts to Architectural White and Graphite, instead of a Graphite background, which would be invisible on Graphite.
2. **Link hover** thickens the underline instead of turning Steel Blue (§3 bans Steel Blue text).
3. **Font fallback and preload** were added to keep CLS at 0 (not in the task, but required by §10).
4. **Footer accessible name**: a visually hidden "SherPartners · " was added because the logo is `aria-hidden`.

## Delivery

- Branch `feat/s04-brand`, 7 commits on top of `main`, plus this report update.
- PR: [#4](https://github.com/eriksher-dot/sherpartners-site/pull/4) against `main`. **Merged 2026-12-03 00:37 (Tallinn time), CI passed.**
- CI on PR #4: **success** (`e0752ad`, [run 46986918496](https://github.com/eriksher-dot/sherpartners-site/actions/runs/46986918496)).
- **Deployed 2026-12-03 01:02 (Tallinn time)** by the merge to `main`: `Deploy to GitHub Pages` [run 46990768909](https://github.com/eriksher-dot/sherpartners-site/actions/runs/46990768909) succeeded on `79c4912`. Verified 2026-12-03: https://sherpartners.ee/et/ serves the S04 build (process modules inlined, `last-modified` 2026-12-03 01:02:30 Tallinn time).
