# TASK-S01 — Build the SherPartners website v1 (Astro, ET/EN, GitHub Pages)

**Status:** Ready · **Date:** 2026-12-01 · **Owner:** Erik · **Executor:** Claude Code, in `~/Projects/sherpartners-site`
**Report to:** `docs/reports/S01-report.md`

## 0. Sources and precedence

1. **This task** (decisions taken on 2026-12-01 after the design review).
2. `SherPartners_Website_Decisions_v1.md` (W-01 … W-10), in the claude.ai project "SherPartners".
3. `SherPartners_website_brief_ET_EN.md` v1.0, in the same project.

Where they differ, the higher item wins. Erik will paste or attach the two project docs into the session. If they are missing, ask for them before Phase 2.

**In the repo already:**
- `docs/design/variant-a-reference.html` is the **approved design (variant A)**, exported from the Claude Design canvas. Open it in a browser. It is the visual reference *and* the approved Estonian copy. It is not production code (inline styles, no i18n, no a11y polish).
- `public/illustrations/*.svg` are the five approved illustrations: `hero`, `service-process`, `service-automation`, `service-solutions`, `service-data`. Use them as they are. They are decorative (`aria-hidden`), so the hero gets its accessible text from the `<img alt>` per locale.
- `CNAME` (`sherpartners.ee`) and the placeholder `index.html` at the repo root.

## 1. Decisions (do not reopen)

| # | Decision |
|---|---|
| D1 | **Variant A** ("Arhitekti joonis"): light page, white bands, dark assessment band, 4 service cards with illustrations, numbered 01–04 process row. |
| D2 | **Header = wordmark + `ET \| EN` only.** No nav menu, **no header CTA button**. |
| D3 | **`/` always goes to `/et/`.** No browser-language or geo detection. GitHub Pages has no server redirects, so use a static `index.html` with `<meta http-equiv="refresh" content="0; url=/et/">`, `<link rel="canonical" href="https://sherpartners.ee/et/">`, and a visible link as fallback. |
| D4 | **Footer links stay**: Services, Assessment, Contact (in-page anchors) + Privacy notice + copyright line. They are the only navigation. |
| D5 | **Four services** (W-01). Service 3 = "Digitaalsed lahendused: arendus ja haldus / Digital Solutions: Build & Run". |
| D6 | **Contact = e-mail link only**, `erik@sher.com`, lightly obfuscated (W-07). No form, no backend, no `.env`. |
| D7 | **No legal details published** (W-05). No analytics, no cookies, no cookie banner (W-10). |
| D8 | Stack: **Astro, static output, GitHub Pages via GitHub Actions** (W-08). |

## 2. Scope

**Pages**
- `/et/` and `/en/` — the landing page.
- `/et/privaatsus/` and `/en/privacy/` — short privacy-notice draft (see §6).
- `404.html` — bilingual (short ET line + EN line, link to `/et/` and `/en/`).
- `/` — redirect as in D3.

**Landing page sections (in this order)**
1. Header (D2)
2. Hero
3. Problem
4. Services (`#services`) — 4 cards
5. Assessment (`#assessment`) — dark band, paid service
6. How we work — 01 Understand → 02 Validate → 03 Build → 04 Evolve
7. Technology & EU-aware delivery
8. Why SherPartners — 5 points
9. Contact (`#contact`)
10. Footer (D4)

Use the **same anchor ids in both languages** (`services`, `assessment`, `contact`) so that the language switch can keep the current section. The switcher is a plain link to the other locale's equivalent page. A tiny inline script may append `location.hash`. Without JS it still works.

**Out of scope:** contact form, CMS, analytics, Organization schema (until W-05), About section, image generation, dark mode.

## 3. Copy

- **Estonian:** use the text in `docs/design/variant-a-reference.html` **verbatim**. It is the approved, shortened version of brief §7. Where the reference has no text (meta tags, alt text, 404, privacy page, skip link), use brief §7 / §15 or write plain Estonian in the same voice.
- **English:** brief §8, **shortened to mirror the ET reference**. That means the same structure, the same number of bullets, and the same cuts. Use the service and assessment lists below exactly. For the other sections, take the brief §8 sentences that correspond to the ET reference sentences and leave out what ET leaves out. EN must read like original B2B English, not a translation.
- Slogan stays exactly **"Stop doing busywork. Start creating value."** in both languages.
- Voice: "we" / "meie" (W-02).
- ET header language nav `aria-label="Keel"`, EN `aria-label="Language"`.

### EN — services (5 bullets each)

**Business & Process Optimisation** — *Understand the problem before proposing the solution.*
We analyse needs and processes, involve the people who use them, and find ways to simplify how work gets done.
- Business needs and problem analysis
- User and stakeholder interviews
- Process mapping and bottleneck identification
- Simplification and optimisation recommendations
- Assessment of potential business impact

**AI & Intelligent Automation** — *Let technology take care of repetitive work.*
We apply AI and automation where they reduce manual effort and make existing systems more capable.
- AI opportunity and business-value assessment
- Large language model (LLM) solutions and integrations
- Document and unstructured-data processing
- Intelligent workflow automation
- AI assistants, and agents where appropriate

**Digital Solutions: Build & Run** — *Build solutions that evolve with your business.*
We design and develop modular, API-based solutions, and keep them running and improving after launch.
- Concepts, visual mock-ups and interactive prototypes
- Proof of Concept (POC) before a larger investment
- Modular architecture and API integrations
- SaaS application development
- Maintenance, monitoring and iterative development

**Data Management & Analytics** — *Turn data into practical business value.*
We help businesses collect, manage, analyse and use their data for better decisions.
- Data collection, processing and quality improvement
- Data analysis and data mining
- Business metrics and KPI design
- Reusable reporting and presentation layers
- Management views and decision support

### EN — assessment

- Eyebrow: **PAID STANDALONE SERVICE**
- Title: **Automation & Efficiency Assessment**
- Sub-slogan: **Find the inefficiencies. Unlock the opportunities.**
- Steps (6) and deliverables (6): brief §8.5, shortened like the ET reference.
- Closing line: *The assessment is a paid, standalone service. Scope, deliverables and fee are agreed before work begins.*
- CTA: **Request an assessment** → `mailto:` with subject "Assessment proposal" (ET: "Hindamise pakkumine", as in the reference).

### CTAs

| Place | ET | EN | Target |
|---|---|---|---|
| Hero primary | Räägime sinu vajadusest | Let's talk | `#contact` |
| Hero secondary | Tutvu meie teenustega | Explore our services | `#services` |
| Assessment | Küsi hindamise pakkumist | Request an assessment | mailto + subject |
| Contact | Võta ühendust | Contact SherPartners | mailto |

The hero primary CTA goes to `#contact` (not straight to mailto). This is a change from the reference, so the visitor sees the contact context first.

## 4. Design

- Match `variant-a-reference.html`: layout, spacing, type scale, colours, borders, the dark assessment band, and the accent top-border on step 04.
- Put design tokens in one CSS file as custom properties (brief §10 values; the accent is `#315CEB`). Use mid-greys from the reference (`#4A4E55`, `#3B3F45`, `#C9CBCF`, `#B4B7BC`). Check that every text/background pair meets WCAG AA.
- **Fonts: self-host** Inter (400/500/600/700) and IBM Plex Mono (400/500), for example via `@fontsource/*` or local `woff2`. **No Google Fonts requests** (privacy and no third-party calls). Check that Estonian glyphs render (õ ä ö ü š ž).
- Illustrations: `<img src="/illustrations/….svg" width height alt="">` (service cards: `alt=""`). Hero alt:
  - ET: "Joonis: eraldi plokid liidetakse korrastatud süsteemiks"
  - EN: "Drawing: separate blocks joined into an organised system"
- Responsive: the reference wraps via flex. Check 360, 768, 1024 and 1440 px. On mobile, the hero image stacks under the text.
- Motion: none required. If you add any, respect `prefers-reduced-motion`.
- Visible focus styles, a skip link to `<main>`, and one `h1` per page.

## 5. Technical

- Astro (current stable), TypeScript, **no UI framework**, plain CSS (scoped component styles + the tokens file). Keep dependencies minimal.
- Content in `src/content/i18n/et.ts` and `en.ts` (typed, same shape, with a type check that both have every key). Components take no hard-coded strings.
- `astro.config`: `site: 'https://sherpartners.ee'`, static output, `trailingSlash: 'always'` (or consistent equivalent). Use Astro i18n routing or plain `src/pages/et/` and `src/pages/en/`, whichever is simpler.
- Head per page: title + description (brief §15), canonical, `hreflang` et / en / `x-default` (→ `/et/`), Open Graph basics, `<html lang>`.
- `sitemap.xml` (`@astrojs/sitemap` or hand-written) and `robots.txt` pointing to it.
- **Email obfuscation:** don't put the full address as plain text in the HTML. Assemble the `mailto:` and the visible address in a small inline script. Include a `<noscript>` fallback that shows `erik [ät] sher.com` / `erik [at] sher.com`.
- Footer year from build time.
- **Repo housekeeping:** move `CNAME` → `public/CNAME` so it lands in the build output. Delete the root placeholder `index.html` (Astro's output replaces it). Add `.gitignore` (node_modules, dist, .astro) and a README (run, build, deploy, where copy lives).
- **Deploy:** `.github/workflows/deploy.yml` using the official `withastro/action` + `actions/deploy-pages`, triggered on push to `main` (and `workflow_dispatch`). **Erik must switch** Settings → Pages → Source to **GitHub Actions**. Put that in the report as a manual step. Do not try to change it yourself unless `gh` is authenticated and Erik agrees.

## 6. Privacy notice (draft)

Short page in both languages, stating facts only:
- The site uses no cookies, analytics or tracking, and has no forms.
- If you e-mail us, we use your message only to reply and to handle your request.
- Hosting: GitHub Pages (GitHub, Inc.). The host may process technical data such as IP addresses in server logs. Link to GitHub's privacy statement.
- Data controller name, registry code, address and retention period: **TODO**. Show them on the page as a visible placeholder like "[täpsustamisel]" / "[to be confirmed]", and list them in the report.
- No legal claims beyond this. Mark the page "Mustand / Draft" in a comment in the source, not on the page.

## 7. Git workflow

- Work on branch `feat/s01-site`. Commit in logical steps (English messages).
- Push the branch and open a PR to `main`. **Do not merge** until Erik has reviewed the local preview or the PR. Merging deploys to the live domain.

## 8. Execution phases

1. **Inspect** the repo and confirm the plan in 5–10 lines (expected: no app yet, only the placeholder + design assets).
2. **Scaffold** Astro, tokens, fonts, layout, i18n modules (all keys in both locales).
3. **Build** the sections + privacy + 404 + root redirect.
4. **SEO / a11y / perf:** metadata, hreflang, sitemap, robots, keyboard pass, contrast check.
5. **Deploy setup:** workflow, CNAME, README.
6. **Test and report:** `astro check`, `astro build`, preview both locales, click every link and anchor, test the language switch keeping the hash, try 404, test the root redirect. Run Lighthouse if available, and report real numbers only.

## 9. Acceptance

- [ ] `/et/`, `/en/`, `/et/privaatsus/`, `/en/privacy/` and `404` build and load. `/` lands on `/et/`.
- [ ] The ET page matches the variant A reference visually and in its copy. The EN page has the same structure.
- [ ] The ET interface has no English except the slogan (and "SherPartners").
- [ ] Header has only the wordmark + `ET | EN`. The switch keeps the section.
- [ ] Assessment is marked as paid. No price, no "free".
- [ ] The e-mail address is not in the HTML as plain text. mailto links work.
- [ ] No third-party requests at runtime (fonts are self-hosted). No cookies.
- [ ] canonical + hreflang + sitemap + robots are correct for `https://sherpartners.ee`.
- [ ] Keyboard navigable, visible focus, AA contrast, one `h1`.
- [ ] `public/CNAME` present. The deploy workflow is in place. A PR is open and not merged.

## 10. Report (`docs/reports/S01-report.md`)

1. What was built (short), routes, file tree.
2. How to run, build and deploy. Manual steps for Erik (Pages source = GitHub Actions, then merge).
3. Test results: build/check output, the viewports checked, Lighthouse numbers if run.
4. Deviations from the reference or this task, and why.
5. Open TODOs: legal details (W-05), privacy controller data, domain e-mail, the decision on publishing `Organization` schema, and anything else found.
