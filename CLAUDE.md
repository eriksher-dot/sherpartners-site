# CLAUDE.md — sherpartners-site

Static, bilingual (ET/EN) one-page site for SherPartners at `https://sherpartners.ee`.
Astro, GitHub Pages, public repo `eriksher-dot/sherpartners-site`. Owner: Erik.

## Read first

1. `docs/decisions.md`: owner decisions W-01… and open items. **They override the original brief** and any older task text.
2. The current task in `docs/tasks/TASK-Sxx.md` (the highest number is the active one). A task overrides `docs/decisions.md` only where it says so explicitly.
3. `README.md` for commands and where things live.

`docs/decisions.md` is a copy. The master is `SherPartners_Website_Decisions_v1.md` in the owner's claude.ai project. If the two differ, stop and ask; do not edit decisions on your own.

## Working rules

- **Plan first.** Before editing, post a short plan (files, approach) and wait for Erik's "go".
- **Branch + PR, never `main`.** Branch `feat/sNN-<topic>`, commits in English, push, open a PR. **Do not merge**; Erik reviews and merges. Merging to `main` deploys.
- **Report** every task in `docs/reports/SNN-report.md`: files changed, deviations, open issues.
- **Screenshots:** the repo is public and S04 added ~2.4 MB. Keep report screenshots small (compressed PNG/WebP, cropped) or attach them to the PR instead of committing them.
- **Checks before the PR:** `npm run check`, `npm run build`, no console errors, no horizontal scroll at 320 px, hero CTA visible at 390×844, CLS 0.
- Code, comments, docs and commits in **English**. Site copy in Estonian and English.

## Content rules

- All copy lives in `src/content/i18n/et.ts` and `en.ts` (same typed shape). Components contain no hard-coded text.
- **Never invent** company details, prices, clients, case studies or numbers. Examples on the site are illustrative and labelled as such.
- Estonian addresses the reader as **"teie"**, buttons included (W-13). The company speaks as **"meie"** (W-02).
- Not on the site yet: legal details / registry code / address (W-05), prices or a fixed assessment scope (W-14), an About section (W-15), a contact form (W-07), a menu (W-03), cookies or analytics (W-10).
- Contact is an e-mail link only (`erik@sher.com`, obfuscated in the build).

## Brand rules (Brand Identity v1.0, W-16…W-20)

- The brand package lives **outside the repo** (`~/Documents/SherPartners_Website_Brand_Package_v1.0/`). Copy only the asset files a task names. **Never** copy its `docs/` or `reference/` folders into this repo.
- **The S symbol is locked:** do not redraw, reshape, recolour, crop or distort it. If a task seems to need that, stop and report.
- Palette only: Graphite `#1F2A35`, Steel Blue `#4A7A8C` (accent), Technical Grey `#C9D1D6`, Architectural White `#F5F4EF`, plus white. Tokens in `src/styles/tokens.css`; do not add a parallel system.
- **Contrast:** all text ≥ 4.5:1 (AA). No Steel Blue body-size text or inline links on light backgrounds (4.28:1). No Steel Blue text on Graphite (3.09:1). Button hover = Graphite; on the dark band, a light hover.
- **Manrope only**, self-hosted (`@fontsource/manrope`). No Google Fonts or other third-party requests at runtime.
- Logo and modules contain live text, so they are **inlined** SVG (an `<img>` would fall back to Arial). Header/footer use the compact lockup without the descriptor (W-17). No ™ or ®.
- Dynamic modules ≥ 72 px high wherever used.
- The one-time hero drawing animation stays (W-18); always respect `prefers-reduced-motion`.

## Where things live

| What | Where |
|---|---|
| Copy (ET/EN) | `src/content/i18n/` |
| E-mail, URLs, paths, anchors, section order | `src/config.ts` |
| Tokens | `src/styles/tokens.css`, global styles `src/styles/global.css` |
| Sections | `src/components/sections/*.astro` |
| Logo, modules | `src/components/brand/`, `public/brand/` |
| Illustrations | `public/illustrations/` |
| Tasks, reports, decisions | `docs/tasks/`, `docs/reports/`, `docs/decisions.md` |
