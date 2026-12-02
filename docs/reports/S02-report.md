# S02 report — Landing page content v2

**Date:** 2026-12-02 · **Task:** `docs/tasks/TASK-S02.md` · **Branch:** `feat/s02-content` · **Status:** built and tested locally; PR open, **not merged**.

## 1. What changed

The ET and EN copy is replaced with TASK-S02 §4, used verbatim. The section order is now: Hero → Problem → **Approach** (`#approach`) → Services → Assessment → How we work → **Examples** (`#examples`) → Why → Contact → Footer.

| Area | Change |
|---|---|
| Meta | New title and description in both locales (§4.1) |
| Hero | New copy. The secondary CTA now goes to `#assessment` |
| Problem | Three paragraphs + tagline |
| **Approach (new)** | `sections/Approach.astro`: heading and paragraph on the left, three white statement cards stacked on the right. The cards drop below the text on narrow screens. |
| Services | Section intro and bold lead lines removed. Each card has an illustration, a title, one sentence and 6 bullets. The illustration order is unchanged. |
| Assessment | New copy. The sub-slogan is the approved English line, marked `lang="en"` |
| How we work | Intro and tagline removed. New step 2 ("Hindame" / "Assess") and step 4 ("Rakendame ja täiustame" / "Implement & evolve"). The row is now a grid: 4 columns from 900 px, 2 columns from 560 px, 1 column below that. |
| **Examples (new)** | `sections/Examples.astro`: a white band with the heading and the visible "illustrative, not client stories" intro, then three cards. Each card is a `<dl>` with mono labels (Olukord / Võimalik lahendus / Mida mõõdame). Three columns from 1024 px, stacked below that. |
| Why | New intro paragraph (the EU/EEA sentence moved here) + 5 new items |
| Technology | Section, component, dictionary keys and styles removed |
| Contact | New title, body and EN CTA ("Get in touch") |
| Footer | `SherPartners · <positioning> · <slogan>`; links unchanged |
| `types.ts` | Removed `technology`, `services.intro`, `services.items[].lead`, `process.intro`, `process.tagline`. Added `approach`, `examples`, `why.intro`, `footer.positioning`. Both locales type-check. |
| `config.ts` | Anchors `approach` and `examples` added |
| ET voice | Formal "teie" throughout. The privacy page had three informal forms; only those were changed (see §4) |

## 2. Page height at 390 px (before / after)

Measured in headless Chrome with mobile emulation at 390×844, on the production build, after fonts loaded.

| Page | S01 | S02 | Change |
|---|---|---|---|
| `/et/` | 9 997 px | 11 305 px | +1 308 px (+13 %) |
| `/en/` | 9 467 px | 11 211 px | +1 744 px (+18 %) |

**Hero primary CTA in the first screen (390×844):** yes. Its bottom edge is at 686 px on ET and 659 px on EN; the screen is 844 px tall. In S01 the values were 631 and 604 px.

## 3. Screenshots

All in `docs/reports/s02/`:

- Approach: `s02-et-approach-390.png`, `s02-et-approach-1440.png`, `s02-en-approach-390.png`, `s02-en-approach-1440.png`
- Examples: `s02-et-examples-390.png`, `s02-et-examples-1440.png`, `s02-en-examples-390.png`, `s02-en-examples-1440.png`
- How we work at 1024 px (row check): `s02-et-process-1024.png`, `s02-en-process-1024.png`

## 4. Test results

All run locally on 2026-12-02 against `astro preview` (production build).

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints (29 files) |
| `astro build` | OK |
| ET informal pronouns | No "sinu / sul / sulle / sind" in the rendered text, `alt`, `aria-label`, meta or title of `/et/`, `/et/privaatsus/` or `/404.html` |
| ET English | The only English on `/et/` is the slogan (h1 and footer) and the assessment sub-slogan, both with `lang="en"`, plus "SherPartners", "POC" and "API". I checked by intersecting the ET and EN word sets. |
| Hero CTAs | ET/EN → `#contact` and `#assessment` |
| In-page anchors | Every `href="#…"` on both pages resolves to an existing element |
| Footer | Positioning line shown. Links go to `/{locale}/#services`, `#assessment`, `#contact` and the privacy page |
| Language switch | `/et/#approach` → `/en/#approach`; `/et/#examples` → `/en/#examples`; and back from EN to ET |
| mailto | Assessment CTA has its subject (ET "Hindamise pakkumine", EN "Assessment proposal"); contact links work; no plaintext address in `dist` |
| Horizontal overflow | None at 360 px or 390 px (ET and EN) |
| How we work at 1024 px | 4 steps in one row, ET and EN (screenshots) |
| Headings | One `h1`. Section titles are `h2`; card and step titles are `h3` |
| PR CI (#2) | **pass** (19 s): npm ci, astro check, astro build, plaintext-email check |
| Lighthouse | not run (as in S01) |

## 5. Deviations and notes

1. **Privacy page: voice only.** §1 says the privacy pages stay unchanged, but §3 requires no "sinu/sul/sind" anywhere in the ET UI. I changed only the three informal forms: "Kui kirjutad" → "Kui kirjutate", "sinu sõnumit … sulle … sinu päringu" → "teie … teile … teie", and "kirjuta meile" → "kirjutage meile". The content is unchanged.
2. **ET CTAs keep the informal imperative.** "Tutvu hindamisteenusega", "Küsi hindamise pakkumist" and "Võta ühendust" are used verbatim from §4. They use the informal "sina" verb form, while the rest of the page uses "teie". The 404 page's "Mine avalehele" has the same form. **Erik to decide:** keep them as button convention, or change to "Tutvuge", "Küsige", "Võtke ühendust" and "Minge avalehele".
3. **Typographic apostrophes in EN.** "users’", "let’s" and "Let’s" use ’ instead of ', as in S01. The wording is unchanged.
4. **How we work layout.** The step row changed from flex to grid. In S01 it already broke into 3 + 1 at 1024 px, and the longer step-4 title made this more visible. It now holds 4 columns from 900 px.
5. **Examples band is white** with off-white cards. This separates the section from How we work and Why, which sit on the page background.

## 6. Open TODOs

1. **Favicon:** `/favicon.ico` returns 404, so each page load logs one console error. This was already true in S01; the S01 report missed it. It needs a small brand icon (Erik's call).
2. ET CTA voice (§5.2): Erik to decide.
3. Unchanged from S01: legal details (W-05), privacy controller data and retention period, domain e-mail, `Organization` schema, `og:image`, Lighthouse numbers.
