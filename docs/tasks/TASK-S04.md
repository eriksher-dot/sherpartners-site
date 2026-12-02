# TASK-S04 — Apply brand identity v1.0 (logo, palette, Manrope, favicon, process modules)

**Status:** Ready · **Date:** 2026-12-02 · **Owner:** Erik · **Executor:** Claude Code, in `~/Projects/sherpartners-site`
**Base:** `main` (S01–S03 merged) · **Branch:** `feat/s04-brand` · **Report:** `docs/reports/S04-report.md`

## 0. Source package and precedence (read first)

The approved brand package is **outside the repo**: `~/Documents/SherPartners_Website_Brand_Package_v1.0/`. If the folder name differs slightly, find it under `~/Documents/` and say which path you used. Read its `README.md` and `docs/Brand_Identity_Guidelines_v1.0.pdf`.

**Precedence (owner decision, 2026-12-02):**

1. **Visual identity comes from the package:** S symbol, logo artwork, palette, Manrope, dynamic modules, favicon, and the brand rules in README §3–§7 and the guidelines PDF. These replace the earlier design instructions in TASK-S01 §4 (colours and fonts), TASK-S03 §1a (mono labels) and the temporary cube favicon.
2. **Everything else comes from this task and the current site.** That covers content, structure, sections, voice and decisions W-01…W-15, and it overrides the package.
   - **Do not use** `docs/Website_Brief_ET_EN.md` or `docs/Strategy_Playbook_ET_EN.md` from the package. They are outdated or internal.
   - **No copy changes**, except the one EN eyebrow change in §6.
3. Where this task explicitly decides something that the package README says differently, this task wins (§2 header and footer lockup, §7 hero animation).

**Never** copy the package's `docs/` or `reference/` folders, or the package itself, into the repo. The repo is public. Copy only the asset files listed below.

**Locked:** do not redraw, reshape, recolour facets of, crop or distort the S symbol. If something seems to require it, stop and report.

## 1. Plan first

Before editing, post a short plan (5–10 lines): files you will touch, how you will inline the SVGs, and how you will derive the compact lockup. **Then wait for Erik's "go".**

## 2. Logo

### 2a. Compact lockup (approved by the owner)

Header and footer use a **compact horizontal lockup**: the approved `sherpartners_logo_horizontal_color.svg` **without the descriptor line** ("BUSINESS & TECHNOLOGY EFFICIENCY").

How to derive it:
- Symbol group: identical paths, fills and transform (`translate(0 0.5) scale(0.95)`).
- Wordmark: the same `<text>` (Manrope 700, size 58, letter-spacing −1.6, fill `#1F2A35`).
- Move the wordmark vertically so that its cap height is centred on the symbol's height. This is the only placement change. Keep the horizontal gap (x = 220) unchanged.
- Crop the `viewBox` to the artwork (measure in the browser with Manrope loaded; the original has about 300 units of empty space on the right). Add a small, even margin.
- Make two files: `public/brand/sherpartners_logo_compact_color.svg` and `public/brand/sherpartners_logo_compact_mono_white.svg` (the white one from the approved mono-white file, same derivation; for later use on dark backgrounds).
- Show the compact lockup next to the original in the report (screenshot) for Erik to confirm.

### 2b. Font inside the logo

The logo SVG contains live text. In an `<img>`, the page's Manrope does **not** load and the wordmark falls back to Arial. So **inline the compact SVG** in the header and footer components (it is about 1 KB), where the page's Manrope applies.
- The outer link has the accessible name (`aria-label` = `a11y.homeLink`). The inline `<svg>` is `aria-hidden="true"` and `focusable="false"`. Remove the `<title>`/`<desc>` ids from the inline copy, or make them unique.
- The `.svg` files in `public/brand/` stay for other uses.

### 2c. Placement

- Header: the compact lockup replaces the current text wordmark. It links to the current locale's home. Height about 36 px on desktop and 30 px under 640 px. Keep the intrinsic aspect ratio (set height only).
- Footer: the compact lockup (about 28 px) replaces the bold "SherPartners" text. The positioning line and slogan stay as HTML text, as now. That localised HTML line is how the ET page shows the Estonian descriptor.
- The full lockup with the English descriptor is **not used on the site** (it would put English text on the ET page). Copy the four approved logo SVGs to `public/brand/` anyway, for future use.
- No ™ or ® anywhere. The mark is not registered.

## 3. Palette and tokens

Update the existing tokens file (do not create a parallel system):

| Role | Value |
|---|---|
| Page background | Architectural White `#F5F4EF` |
| Surface (cards) | `#FFFFFF` |
| Text, headings | Graphite `#1F2A35` |
| Secondary text | Tints of Graphite (mixed towards Architectural White), **≥ 4.5:1** on their background. No other hues. |
| Lines, borders, construction lines | Technical Grey `#C9D1D6` |
| Accent (primary buttons, the highlighted step, focus ring) | Steel Blue `#4A7A8C` |
| Primary button | Steel Blue background, white text (4.72:1). Hover/active: Graphite background. |
| Dark band (assessment) | Graphite `#1F2A35` background. Text white or light tints (AA). **Do not use Steel Blue for text on Graphite (3.09:1).** The button on the band stays Steel Blue with white text. |
| Corner ticks | Graphite at about 35 % opacity |

- Steel Blue as text on light backgrounds is only 4.28:1. Do **not** use it for body-size text or inline links. Links stay Graphite with an underline.
- Remove `#315CEB`, `#17191C`, `#F7F7F4` and the other old greys from the codebase. Grep and report.
- Check every text/background pair against AA and list them in the report.

## 4. Typography

- **Manrope only.** Self-host it (for example with `@fontsource/manrope`) at weights 400, 500, 600, 700 and 800. No Google Fonts requests.
- Remove Inter and IBM Plex Mono (dependencies, `@font-face`, CSS).
- Keep the existing type scale, sizes and line-heights unless Manrope's wider letterforms cause overflow. In that case, adjust minimally and report. Re-check the hero CTA in the first screen at 390×844, no horizontal scroll at 320/360 px, and the big Problem statement.
- **Section labels (S03):** keep the hairline + number + name, but set them in Manrope 600, uppercase, `letter-spacing` about 0.12em, 12–13 px, secondary text colour. This matches the logo descriptor's typographic style. Example: `—— 02 · LÄHENEMINE`.
- The eyebrows ("TASULINE ISESEISEV TEENUS", hero eyebrow) use the same label style.

## 5. Illustrations (recolour only)

Recolour the five site illustrations in `public/illustrations/` and the inlined hero copy. **Do not change their geometry.**

| Old | New |
|---|---|
| `#2B2E33` (strokes) | `#1F2A35` |
| `#315CEB` (accent) | `#4A7A8C` |
| `#BDBEB8` (construction lines) | `#C9D1D6` |
| `#FFFFFF` (top faces) | `#FFFFFF` (unchanged) |
| `#EFEFEA` (left faces) | `#F5F4EF` |
| `#E3E3DD` (right faces) | `#C9D1D6` |

Keep the pencil filter. Screenshot each illustration after the change. If the construction lines become too faint to see on `#F5F4EF`, report it; do not invent a new grey.

## 6. One copy change

EN hero eyebrow and EN footer positioning: change "Business Efficiency & Technology Partner" to **"Business & Technology Efficiency Partner"**, to match the logo descriptor. The ET text ("Äri- ja tehnoloogiaefektiivsuse partner") already matches and stays as it is.

## 7. Hero animation stays

The S03 one-time self-drawing hero stays (owner decision, overriding README §5 "avoid decorative animation"). Only its colours change (§5). Reduced-motion behaviour unchanged.

## 8. Process steps: dynamic modules 01–04

In "How we work", replace the plain step numbers `01–04` with the approved dynamic modules `dynamic_01.svg` … `dynamic_04.svg`.

- **Inline** them (same font reason as the logo), each with unique ids, `aria-hidden="true"`. The step's order is carried by the ordered list or by visually hidden text.
- Rendered size **at least 72 px high** at every breakpoint. At smaller sizes the number is illegible (it is about 7 px at 48 px). All four use the same size and alignment.
- Keep the top hairline per step. Step 04's accent line becomes Steel Blue.
- Use no other modules on the site (A/B/AI/API/✓). Copy all module SVGs to `public/brand/modules/` for future use.

## 9. Favicon and icons

- Replace the temporary cube favicon with the locked S symbol:
  - `public/favicon.svg` ← package `brand/assets/favicons/favicon.svg` (unchanged).
  - `public/favicon.ico` ← generated from the package PNGs 16/32/48 (multi-size `.ico`).
  - `public/apple-touch-icon.png` ← package `favicon-180.png`.
  - Also add `favicon-192.png` and `favicon-512.png` (copy them; a web manifest is not needed).
- Check the favicon in a light and a dark browser tab bar. If the dark facets disappear on a dark tab bar, **report it with a screenshot; do not change the symbol's colours.**

## 10. Checks

- `astro check`, `astro build` and CI green. No console errors.
- Screenshots of ET and EN at 360, 390, 1024 and 1440 px: header, hero (end state), Services, the Assessment band, How we work (modules) and the footer. Also the compact lockup next to the original (§2a).
- AA contrast table for all text/background pairs (§3).
- Grep: no `#315CEB`, `Inter`, `IBM Plex`, `#17191C` left. No package `docs/` or `reference/` files in the repo.
- Hero CTA visible in the first screen at 390×844. No horizontal scroll at 320 px.
- The logo wordmark renders in Manrope (check in the screenshot and in computed styles).
- CLS still 0.

## 11. Git and delivery

- Branch `feat/s04-brand`, commits in English. Push and open a PR. **Do not merge.** Erik reviews and merges.
- Report (`docs/reports/S04-report.md`): files changed, assets used (package path → repo path), the contrast table, screenshots, deviations, open issues (especially §2a lockup confirmation, the §5 construction-line visibility, and the §9 dark-tab favicon).
