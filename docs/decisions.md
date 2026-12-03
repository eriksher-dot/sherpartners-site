<!-- Copy of SherPartners_Website_Decisions_v1.md from the owner's claude.ai project (master). Synced 2026-12-03 (W-17 footer logo, W-21). Do not edit here; update the master and re-copy. -->

# SherPartners website — decisions v1

**Date:** 2026-12-01 (v2 additions 2026-12-02/03) · **Owner:** Erik · **Applies to:** `SherPartners_website_brief_ET_EN.md` (v1.0). This file **overrides the brief** where they differ.
**Design canvas:** "SherPartners landing page — kaks varianti" (Claude Design), variants A (Arhitekti joonis) and B (Tehniline plaan), Estonian copy.
**Master:** this file in the claude.ai project "SherPartners". The repo keeps a copy as `docs/decisions.md`; re-copy it after every change here.

## Precedence (2026-12-02)

1. **Visual identity:** SherPartners Website Brand Package v1.0 (`~/Documents/SherPartners_Website_Brand_Package_v1.0/`, kept outside the public repo): locked S symbol, logo artwork, palette, Manrope, dynamic modules, brand rules.
2. **Everything else** (content, structure, voice, these decisions, the TASK files): this file and the latest TASK files. They override the package, including its outdated `Website_Brief_ET_EN.md` and its internal `Strategy_Playbook_ET_EN.md`, which are not used for the site.
3. Explicit owner decisions below override the package README where they differ (W-17, W-18).

## Decisions

| # | Decision | Overrides in brief |
|---|---|---|
| W-01 | **Four services, not five.** "Digital products & SaaS" and "Application management & continuous improvement" are merged. Four blocks match the four illustrations. *Service names and bullets superseded by W-12 (content v2).* | §3, §7.4, §8.4 |
| W-02 | **"Meie" (we) voice** throughout the copy. Reader addressed as **"teie"** in Estonian (W-13). | — |
| W-03 | **No menu.** One page; the header has the logo and the `ET \| EN` language switch only. "Meist/About" is dropped. Reconfirmed 2026-12-02 against the playbook's 5-item menu. | §5 navigation, §7.1, §8.1 |
| W-04 | ~~Estonian sub-slogan "Leiame, kus aeg kaob. Näitame, kus peitub kasu."~~ **Superseded 2026-12-02:** the assessment sub-slogan is **"Find the inefficiencies. Unlock the opportunities."** in both languages (approved English sub-slogan on the ET page). | §7.5 |
| W-05 | **Legal details later.** Company name, registry code, address and e-mail are **not** published now (Erik is not starting sales or marketing yet). Add them before any active marketing; Estonian law likely requires them for an information-society service provider (to be confirmed). The privacy notice keeps its "[täpsustamisel]" placeholders until then (decided 2026-12-02). | Part VIII |
| W-06 | **Illustrations: SVG line drawings** (isometric, pencil wobble). *Colours superseded by W-19 (brand palette).* | §9 |
| W-07 | **Contact: e-mail link only**, `erik@sher.com` (with light spam obfuscation in the built site). **No contact form** in this phase. A form is a later phase (needs a sending e-mail service and domain e-mail). Reconfirmed 2026-12-02. | §7.9, §8.9, §14 |
| W-08 | **Framework: Astro**, static, on **GitHub Pages** (repo `eriksher-dot/sherpartners-site`, **public**, domain `sherpartners.ee`). Deploy via GitHub Actions on merge to `main`. Erik merges PRs himself. | §11–12 (Next.js suggestion) |
| W-09 | **Separate project** from FleetPilot: its own claude.ai project and its own Claude Code session, with VS Code opened on the `sherpartners-site` folder (not `fleetpilot`). | — |
| W-10 | **Privacy notice:** short draft page (no cookies, no analytics, no form; e-mail contact; GitHub Pages hosting). Data-controller details stay TODO until W-05 is done. No cookie banner. | §5, §14 |
| W-11 | **Variant A** layout. No header CTA button. `/` always redirects to `/et/`. Footer links (Services, Assessment, Contact, Privacy) stay as the only navigation. | — |
| W-12 | **Content v2 (2026-12-02)** from the SherPartners Strategy Playbook v1.0 replaces the brief's §7–8 copy. Source of truth: claude.ai doc "SherPartners veebilehe sisu v2 (ET/EN)" and `claude/TASK-S02.md`. New sections: Approach, Examples (illustrative, clearly labelled). Technology section removed. | §7, §8 |
| W-13 | **Estonian copy addresses the reader as "teie"**, buttons included ("Tutvuge", "Küsige", "Võtke ühendust"). | — |
| W-14 | **No price and no fixed assessment scope on the site yet.** Publish scope and price together once the package has been tested in the first sales conversations. | §4 commercial handling |
| W-15 | **No "About" section yet.** | — |
| W-16 | **Brand identity v1.0 adopted** (package, see Precedence): S symbol (locked), Manrope only, palette Graphite `#1F2A35`, Steel Blue `#4A7A8C` (accent), Technical Grey `#C9D1D6`, Architectural White `#F5F4EF`. Button hover = Graphite (on the dark band: light hover). No Steel Blue text on Graphite, no Steel Blue body-size text. Implemented in `claude/TASK-S04.md`. | §10 |
| W-17 | **Compact lockup on the site:** the approved horizontal logo **without the descriptor line**, wordmark centred on the symbol (y 91 → 128.7, symbol byte-identical). Header and footer 48 px desktop / 40 px mobile (footer raised from 36 px on 2026-12-03 so the wordmark stays legible on the dark footer, W-21). The full lockup with "BUSINESS & TECHNOLOGY EFFICIENCY" is not used on the site. | — |
| W-18 | **Hero self-drawing animation stays** (one-time, reduced-motion respected), overriding the package README's "avoid decorative animation". | — |
| W-19 | **Site illustrations recoloured** to the brand palette; geometry unchanged; stale C2PA records removed. Dynamic modules 01–04 used only in "How we work", at ≥ 72 px. Favicon = locked S symbol (faint on dark browser tabs: accepted). Faint construction lines (1.40:1): accepted. | §9 |
| W-20 | **EN positioning text = "Business & Technology Efficiency Partner"** (matches the logo descriptor). ET "Äri- ja tehnoloogiaefektiivsuse partner" unchanged. | §1 |
| W-21 | **Stronger brand system (S05 choice, 2026-12-03): candidates 1 + 2 + 3 together**, as on the canvas artboard "1 + 2 + 3 koos". (1) Dynamic modules 01–08 next to each section heading, 80 px, above the heading on narrow screens; 05–08 derived in the repo from 04 (number only); module 04 on an Architectural White tile on the dark band; section labels drop their number; process steps use large Manrope 800 Steel Blue numbers instead of modules. (2) Dark Graphite footer with the mono-white compact logo. (3) Approach on a Technical Grey band; labels there use `--color-text-2`. Candidate 4 (✓ module) not taken. Supersedes W-19's "modules 01–04 only in How we work". Implemented in `TASK-S06`. **404 page stays without a footer** (standalone bilingual page; decided 2026-12-03). | — |

## Open

1. **S05 — stronger use of the brand system — DECIDED 2026-12-03: 1 + 2 + 3 (W-21), implementation in `TASK-S06`.** (Erik, 2026-12-03: "little difference from the previous version".) Original plan: a mock-up on the Claude Design canvas next to the current page, then decide, then a task. Candidates (Claude recommends 1–3, 4 optional):
   1. Dynamic S modules 01–08 next to each section heading (72–80 px; above the heading on mobile). The process steps then drop their modules and use large Manrope 800 numbers in Steel Blue, so there are not two identical numbering systems.
   2. Dark Graphite footer with the mono-white compact logo.
   3. One section on a Technical Grey band (Approach or Examples) for rhythm next to the dark assessment band.
   4. One large ✓ module in the assessment deliverables column.
   Watch: eight large S marks may feel heavy. Judge on the mock-up.
   - **2026-12-03: mock-up ready** on the Claude Design canvas "SherPartners S05 — brändisüsteemi variandid" (https://claude.ai/artifact/X8LHX32GybDbLRd9tDYq95): current page, variants 1, 2, 3, all three together (1440 px) and all three at 390 px. Points to decide with the choice:
     - The brand package has modules 01–04 only. The mock-up makes 05–08 the same way (number changed, symbol untouched); the real files need the same derivation, or new artwork from the package.
     - Module 04 on the dark assessment band: the Graphite facets disappear on Graphite, so the mock-up puts it on a small Architectural White tile.
     - With modules, the section labels drop their number ("—— Lähenemine") so the number appears once.
     - On the Technical Grey band, `--color-muted` labels fail AA (3.72:1); the mock-up uses `--color-text-2` (5.13:1).
2. **Repo hygiene:** add `CLAUDE.md` at the repo root (key rules and pointers) and a copy of this file as `docs/decisions.md`, so Claude Code sees the decisions automatically. Future tasks: keep report screenshots small or uncommitted (S04 added ~2.4 MB; the repo is public).
   - **2026-12-03: done.** Both files committed in PR #5 (`dbcdd9b`). After each change to this file, re-copy it to `docs/decisions.md` (in the open PR if there is one, else in a small PR).
3. Erik: consider adding to the claude.ai project instructions: "At the start of each chat, read SherPartners_Website_Decisions_v1.md and list the open items that are due."
4. Before marketing: legal details (W-05), finalised privacy notice, domain e-mail (e.g. `info@sherpartners.ee`).
5. Later: contact form, assessment pricing and scope (W-14), About section, analytics (privacy-friendly, only with a consent assessment).
6. Brand: trademark clearance (separate legal workstream; never show ™/®); outlined-text logo exports before print or wider commercial use (guidelines §6–7).
7. ~~Footer logo size~~ **Decided 2026-12-03:** footer logo = header size (W-17), done in PR #5.

## Status

- TASK-S01 (Astro site, variant A): merged, live.
- TASK-S02 (content v2): merged, live.
- TASK-S03 (section labels, corner ticks, big statement, hero animation): merged, live.
- TASK-S04 (brand identity v1.0): PR #4 merged 2026-12-03 00:37, deployed 01:02, live.
- S05 (brand system, stronger use): mock-up on the canvas; choice 1 + 2 + 3 (W-21).
- TASK-S06 (implement W-21): PR #5 reviewed 2026-12-03; footer logo size (W-17) and this file's copy added to the same PR; waiting for Erik's merge.
