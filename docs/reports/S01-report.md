# S01 report — SherPartners website v1

**Date:** 2026-12-01 · **Task:** `docs/tasks/TASK-S01.md` · **Branch:** `feat/s01-site` · **Status:** built and tested locally; PR open, **not merged**.

## 1. What was built

A static, bilingual (ET/EN) one-page site in Astro 7, matching design variant A. It has no UI framework, no cookies, no analytics and no forms. Fonts are self-hosted. All copy lives in two typed i18n modules.

### Routes

| Route | Content |
|---|---|
| `/` | Meta refresh to `/et/` + canonical + visible fallback link (D3) |
| `/et/`, `/en/` | Landing page: header, hero, problem, services (`#services`), assessment (`#assessment`), how we work, technology, why, contact (`#contact`), footer |
| `/et/privaatsus/`, `/en/privacy/` | Privacy notice draft |
| `/404.html` | Bilingual 404 (served by GitHub Pages for unknown paths) |
| `/sitemap.xml`, `/robots.txt` | Sitemap with hreflang alternates; robots pointing to it |

### File tree (source)

```
.github/workflows/deploy.yml   push to main → withastro/action@v6 → deploy-pages@v5
.github/workflows/ci.yml       PRs: npm ci, astro check, astro build, plaintext-email check
astro.config.mjs               site https://sherpartners.ee, static, trailingSlash 'always'
public/CNAME                   sherpartners.ee (moved from repo root)
public/robots.txt
public/illustrations/*.svg     the 5 approved illustrations, unchanged
src/config.ts                  site URL, e-mail parts, page paths per locale, anchors
src/content/i18n/types.ts      Dictionary interface (both locales must match it)
src/content/i18n/et.ts, en.ts  all copy
src/styles/tokens.css          design tokens (colours, type, spacing)
src/styles/global.css          base, buttons, focus, skip link
src/layouts/BaseLayout.astro   head (meta, canonical, hreflang, OG), header, footer, inline script
src/components/SiteHeader.astro, SiteFooter.astro, MailLink.astro
src/components/LandingPage.astro, PrivacyPage.astro
src/components/sections/{Hero,Problem,Services,Assessment,Process,Technology,Why,Contact}.astro
src/pages/{index,404}.astro, sitemap.xml.ts, et/{index,privaatsus}.astro, en/{index,privacy}.astro
```

## 2. Run, build, deploy

```sh
npm ci
npm run dev       # http://localhost:4321/et/
npm run check     # astro check
npm run build     # dist/
npm run preview
```

**Manual steps for Erik, in this order:**

1. **Settings → Pages → Build and deployment → Source = "GitHub Actions".** Today the repo uses the *legacy* "deploy from branch" source (checked via the API: `build_type: legacy`). **Do this before merging.** If the PR is merged while the legacy source is still active, Pages would publish the raw repo root, which no longer has an `index.html`, and the live site would break.
2. Review the PR (or run `npm run preview` locally) and merge to `main`. The deploy workflow then publishes to `sherpartners.ee`. The custom domain and HTTPS are already configured (`cname: sherpartners.ee`, `https_enforced: true`), and `public/CNAME` keeps the domain.
3. After the first deploy, open `https://sherpartners.ee/` and check that it lands on `/et/`.

## 3. Test results

Everything below was run locally on 2026-12-01 against `astro preview` (production build).

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints (28 files) |
| `astro build` | 6 pages + sitemap built; no warnings |
| Routes (HTTP) | `/`, `/et/`, `/en/`, `/et/privaatsus/`, `/en/privacy/`, `/sitemap.xml`, `/robots.txt` → 200; unknown path → 404 page |
| Root redirect | `/` → `http://localhost:4321/et/` (headless Chrome) |
| Language switch keeps section | `/et/#assessment` → EN → `/en/#assessment` → ET → `/et/#assessment`; privacy EN → `/et/privaatsus/` |
| mailto | Assessment CTA → `mailto:…?subject=Hindamise%20pakkumine`; contact address and button → `mailto:` with the address; the visible address is filled in by the script |
| Plaintext e-mail | `grep -r "erik@sher.com" dist` → no matches (the same check runs in CI) |
| Third-party requests | Only `http://localhost:4321` requested on `/et/` (CDP network log). Fonts load from `/_astro/`. |
| Cookies | `document.cookie` is empty |
| Console errors | none |
| Headings | one `h1` on each page; h2/h3 hierarchy is logical |
| Keyboard | Tab order: skip link → wordmark → ET → EN → hero CTAs → assessment CTA → e-mail → contact CTA → footer links. Every stop shows a 3 px focus outline. The skip link moves focus to `<main>`. |
| Horizontal overflow | none at 360 px (all 4 pages, mobile emulation) or 768 px |
| Viewports checked visually | 360, 768, 1024, 1440 px (screenshots compared with the reference at 1440) |
| Contrast (computed) | body #4A4E55/#F7F7F4 7.8; muted #666B73/#F7F7F4 5.0; button white/#315CEB 5.4; dark band #C9CBCF/#17191C 10.8; eyebrow #B4B7BC/#17191C 8.8. All ≥ 4.5. The `\|` separator in the header (2.5) is decorative and `aria-hidden`. |
| Fonts | Inter 400/500/600/700 and IBM Plex Mono 400/500 loaded from `/_astro/` (latin + latin-ext subsets, so õ ä ö ü š ž are covered) |
| PR CI (`ci.yml`, GitHub Actions) | **pass** (28 s): npm ci, astro check, astro build, plaintext-email check — PR #1 |
| **Lighthouse** | **Not run.** Downloading Lighthouse via `npx` was blocked by the session's permission policy. There are no numbers to report. Erik can run it in Chrome DevTools on the preview or on the live site. |

## 4. Deviations from the reference / task, and why

1. **Hero primary CTA → `#contact`**, not mailto. Specified by the task (§3).
2. **Footer has Services / Assessment / Contact / Privacy links** (D4). The reference footer had only the privacy link. The links point to `/{locale}/#…` so they also work from the privacy page.
3. **Anchor ids are `services`, `assessment`, `contact` in both languages** (task §2). The reference used `teenused`, `hindamine` and `kontakt`.
4. **Container width:** the reference uses `content-box`, so its sections are 1200 px of content plus 32 px gutters. This is reproduced with `border-box` and `max-width: calc(1200px + 2 × gutter)`.
5. **Mobile (≤ 640 px):** the gutter is 20 px (reference 32 px), section padding is smaller, and column gaps are 32 px. Headline sizes scale with `clamp()`. The reference had no mobile rules.
6. **E-mail without JS:** the CTA buttons fall back to `#contact`. The address shows `erik [ät] sher.com` / `erik [at] sher.com` in `<noscript>`.
7. **Language links** carry `lang`/`hreflang` and `aria-current="page"` on the active language. The slogan is marked `lang="en"` on the ET page so screen readers pronounce it correctly.
8. **Sitemap is hand-written** (an endpoint in `src/pages/sitemap.xml.ts`) instead of `@astrojs/sitemap`. This means one dependency fewer, and it includes the hreflang alternates.
9. **Added a CI workflow** for PRs (check + build + plaintext-email check). It was not requested, but it is cheap and protects `main`.
10. **EN assessment headings:** "During the assessment" / "What you receive" mirror the ET "Hindamise käigus" / "Hindamise tulemus". The brief's "The assessment may include" / "Typical deliverables" are not used.
11. **No `og:image`.** There is no raster image, and SVG is not supported by most social previews.

## 5. Open TODOs (need Erik)

1. **Legal details (W-05):** company name, registry code and address. Not published; Estonian information-society-service rules likely require them before active marketing.
2. **Privacy notice:** data controller (name, registry code, address) and the e-mail retention period are shown as `[täpsustamisel]` / `[to be confirmed]`. The page also needs a legal review before marketing.
3. **Domain e-mail** (e.g. `info@sherpartners.ee`) to replace `erik@sher.com`. It is a one-line change in `src/config.ts` plus the `<noscript>` fallback text in the i18n files.
4. **`Organization` schema:** not added. Decide once the W-05 details are confirmed.
5. **Lighthouse numbers:** not measured (see §3).
6. **`og:image`:** optional. It needs a PNG/JPG export of the hero illustration (1200×630) if link previews matter.
7. **Astro telemetry:** Astro's CLI sends anonymous usage data from local dev runs by default. It is disabled in both workflows (`ASTRO_TELEMETRY_DISABLED`). To disable it locally, run `npx astro telemetry disable` (a per-user setting, not changed by me).
8. **Pages source switch + merge** (§2): the manual steps that gate going live.
