# sherpartners-site

The SherPartners website (`https://sherpartners.ee`): a static, bilingual (ET/EN) one-page site built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Requirements

- Node.js 22.23+ (CI uses Node 24) and npm.

## Run locally

```sh
npm ci
npm run dev        # http://localhost:4321/et/
```

## Check and build

```sh
npm run check      # astro check (TypeScript + .astro files)
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
```

## Where things live

| What | Where |
|---|---|
| All page copy (ET / EN) | `src/content/i18n/et.ts`, `src/content/i18n/en.ts` — same typed shape (`types.ts`); `astro check` fails if a key is missing in either |
| Contact e-mail, site URL, page paths, anchors | `src/config.ts` |
| Design tokens (colours, type, spacing) | `src/styles/tokens.css` |
| Landing page sections | `src/components/sections/*.astro` |
| Layout (head, hreflang, header, footer, inline script) | `src/layouts/BaseLayout.astro` |
| Privacy notice (draft) | `src/components/PrivacyPage.astro` + `privacy` keys in the i18n files |
| Illustrations | `public/illustrations/*.svg` |
| Custom domain | `public/CNAME` |
| Design reference (variant A) | `docs/design/variant-a-reference.html` |

Routes: `/` → `/et/` (meta refresh), `/et/`, `/en/`, `/et/privaatsus/`, `/en/privacy/`, `/404.html`, `/sitemap.xml`, `/robots.txt`.

To change copy, edit the i18n files only; components contain no hard-coded text.

## Privacy and third parties

- No cookies, analytics, tracking or forms.
- Fonts (Inter, IBM Plex Mono) are self-hosted via `@fontsource/*`; the site makes no third-party requests at runtime.
- The e-mail address is stored reversed in data attributes and assembled by a small inline script, with a `<noscript>` fallback (`erik [at] sher.com`).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml` (`withastro/action` + `actions/deploy-pages`) and publishes to `sherpartners.ee`.
Pull requests run `.github/workflows/ci.yml` (check, build, e-mail check).

One-time setup: **Settings → Pages → Build and deployment → Source = GitHub Actions.**
