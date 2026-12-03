# TASK-S06 — Stronger use of the brand system (section modules, dark footer, Technical Grey band)

**Status:** Ready · **Date:** 2026-12-03 · **Owner:** Erik · **Executor:** Claude Code, in `~/Projects/sherpartners-site`
**Base:** `main` (S01–S04 merged) · **Branch:** `feat/s06-brand-system` · **Report:** `docs/reports/S06-report.md`
**Decision:** W-21 in `docs/decisions.md` (S05 choice: candidates 1 + 2 + 3).
**Reference mock-up:** Claude Design canvas "SherPartners S05 — brändisüsteemi variandid", artboards "1 + 2 + 3 koos" (1440 px) and "1 + 2 + 3 koos — mobiil 390" (https://claude.ai/artifact/X8LHX32GybDbLRd9tDYq95). The mock-up shows intent; where it and this task differ, this task wins.

## 0. Scope and precedence (read first)

- Read `CLAUDE.md` and `docs/decisions.md` first. All brand rules there apply (locked S symbol, palette, Manrope only, AA contrast, no third-party requests).
- **No copy changes.** All text stays as it is in `src/content/i18n/et.ts` and `en.ts`.
- **No layout changes** beyond the three items below. Section order, spacing tokens, the hero and its animation stay as they are.
- The brand package stays outside the repo. You may read `~/Documents/SherPartners_Website_Brand_Package_v1.0/` to compare module files; copy nothing from its `docs/` or `reference/`.
- Candidate 4 from S05 (a large ✓ module in the assessment column) is **not** part of this task.

## 1. Plan first

Before editing, post a short plan (5–10 lines): files you will touch, how the section module is placed in each section head, and how you derive modules 05–08. **Then wait for Erik's "go".**

## 2. Section modules 01–08 (S05 candidate 1)

### 2a. Module files 05–08

The package ships dynamic modules `01`–`04` only (`public/brand/modules/dynamic_01.svg` … `dynamic_04.svg`). Create `dynamic_05.svg` … `dynamic_08.svg` in the same folder by the **same derivation the package uses for 01–04**:

- Start from `dynamic_04.svg`. Change **only** the number in the `<text>` element and the number in `<title>` and `<desc>`. The S-symbol group (paths, fills, `stroke-linejoin`) must stay byte-identical; the `<text>` position, font, size, weight and fill stay as they are.
- Before writing, diff `dynamic_01.svg` against `dynamic_04.svg` and confirm that they differ only in those places. If they differ in anything else (position, size), stop and report.
- Append to `<desc>`: "Derived in the repo from dynamic_04 (number only), TASK-S06." so nobody mistakes them for package files.
- In the report, show a diff of `dynamic_04.svg` vs `dynamic_05.svg`.

### 2b. Component

Generalise `src/components/brand/ProcessModule.astro` into `src/components/brand/SectionModule.astro`:

- Prop `number: 1 … 8`. It inlines the matching file via `?raw` and `inlineDecorativeSvg` (as now): `aria-hidden="true"`, `focusable="false"`, no ids.
- Prop `tile?: boolean` (default `false`). With `tile`, the module sits on an Architectural White (`--sp-architectural-white`) square with 8 px padding and `--radius` corners. Used only on the dark assessment band, where the Graphite facets would otherwise disappear into the Graphite background.
- Module height **80 px at every width** (≥ 72 px rule). Width follows the 200 : 220 viewBox.
- Delete `ProcessModule.astro` once nothing imports it.

### 2c. Placement

- Every section that has a `SectionLabel` gets its module, numbered from `sectionOrder` in `src/config.ts` (the same source as the label numbers today): Problem 01, Approach 02, Services 03, Assessment 04, Process 05, Examples 06, Why 07, Contact 08. Derive the number in one place; do not hard-code it per section.
- The hero gets no module.
- Layout of each section head: a flex row with `flex-wrap: wrap`, `gap: 20px 24px`, `align-items: flex-start`. The module is `flex: none`; the text block (label + heading, plus intro text where the section already has it inside the head) is `flex: 1 1 280px; min-width: 0`.
  - Desktop: module to the left of the label and heading, top-aligned with the label.
  - Narrow screens: it wraps, so the module sits **above** the label. Check this at 320, 360 and 390 px.
- Assessment (dark band): the module uses `tile`.
- Make a shared head wrapper (component or class) if that is simpler than editing eight heads by hand; your choice, explain it in the plan.

### 2d. Section labels without numbers

With a module showing the number, the label must not repeat it. `SectionLabel.astro` drops the number: "—— Lähenemine" instead of "—— 02 · Lähenemine" (EN likewise). The rule line and the label style stay.

### 2e. Process steps: large numbers instead of modules

So that there are not two identical numbering systems, the "How we work" steps lose their modules and show a large number instead:

- Text "01"–"04", `aria-hidden="true"` (the order is already carried by the `<ol>`).
- Manrope **800**, 64 px, `line-height: 1`, `letter-spacing: -0.03em`, colour `--color-accent` (Steel Blue), 8 px below it before the step title.
- This is display-size text: Steel Blue on Architectural White is 4.28:1, which passes the 3:1 large-text threshold. It does not breach W-16 (no Steel Blue **body-size** text). List it in the contrast table.
- Manrope 800 is already in the font setup; confirm it loads and no extra weight downloads above the fold.
- Step hairlines stay (step 04's line stays Steel Blue).

## 3. Dark Graphite footer (S05 candidate 2)

`src/components/SiteFooter.astro`, on every page (landing ET/EN, privacy ET/EN, 404):

- Background `--color-dark-bg` (Graphite). No top border.
- Logo: the **mono-white compact lockup** `public/brand/sherpartners_logo_compact_mono_white.svg`, inlined the same way as the colour one (add a `variant` prop to `Logo.astro`, default `color`). Height 36 px as now.
- Text colours from the existing dark tokens: positioning line `--color-dark-text-2`; copyright `--color-dark-muted`; links `--color-dark-text-2`, hover `--color-dark-text` with the thicker underline.
- Focus ring on the footer: `--color-dark-text` outline (as on the assessment band).
- Keep the visually hidden "SherPartners · " before the positioning line.
- Vertical padding 48 px (was 40 px) so the band does not look cramped; layout otherwise unchanged.

## 4. Technical Grey band on Approach (S05 candidate 3)

- The Approach section (`sections/Approach.astro`) gets a full-width band with background `--sp-technical-grey` (`#C9D1D6`). The content stays in its `.container`; only the wrapper changes.
- Add a reusable class in `global.css` (for example `.band-grey`) next to `.band-white`; tokens only, no new hex values.
- **Contrast on grey:** `--color-muted` (`#5F676D`) is 3.72:1 on Technical Grey and **fails**. On this band the section label uses `--color-text-2` (`#4A525A`, 5.13:1). Body text `--color-text-2` passes (5.13:1), headings `--color-text` (9.42:1). The three cards stay white (`--color-surface`) with their ticks.
- Focus ring (Steel Blue) on grey is 3.05:1, which passes the 3:1 non-text threshold; Approach has no interactive elements today, so just note it.
- The bands now read: white (Problem), grey (Approach), page (Services), Graphite (Assessment), page (Process), white (Examples), page (Why, Contact), Graphite (footer). Check in screenshots that adjacent band borders do not double up.

## 5. Checks

| Check | Requirement |
|---|---|
| `npm run check` | 0 errors, 0 warnings |
| `npm run build` | all pages, no warnings |
| CI on the PR | green |
| AA contrast | table of every new or changed text/background pair, including the grey band, dark footer and Steel Blue numbers |
| Horizontal scroll | 0 at 320, 360, 390, 1024, 1440 px, ET and EN |
| Module position | left of the head at ≥ 1024 px; above the label at 320/360/390 px |
| Module height | 80 px at every tested width |
| Hero CTA | still in the first screen at 390×844 |
| CLS | 0 on normal loads, ET/EN, 390×844 and 1440×900 |
| Duplicate ids | none in the built HTML |
| External requests, console errors | none |
| Symbol integrity | the S-symbol group in `dynamic_05`–`08` is byte-identical to `dynamic_04` (show the check) |
| ™ / ® | none |

## 6. Report and screenshots

- `docs/reports/S06-report.md`: files changed, the module derivation, contrast table, checks, deviations.
- **Screenshots: keep them small** (the repo is public; S04 added ~2.4 MB). At most six PNGs, quantised, under **800 KB in total**: ET full page at 1440 and 390, the section head at 360 px, the dark footer, the grey band, and the process numbers. Anything else goes in the PR description, not the repo.

## 7. Delivery

- Branch `feat/s06-brand-system`, PR against `main`. **Do not merge**: Erik reviews and merges. Merging deploys.
- If `CLAUDE.md` and `docs/decisions.md` are still uncommitted in the working tree, commit them in this branch as a separate first commit ("docs: add CLAUDE.md and decisions copy").
