# TASK-S02 — Landing page content v2 (new structure and copy, ET/EN)

**Status:** Ready · **Date:** 2026-12-02 · **Owner:** Erik · **Executor:** Claude Code, in `~/Projects/sherpartners-site`
**Base:** `main` (S01 is merged and live) · **Branch:** `feat/s02-content` · **Report:** `docs/reports/S02-report.md`

## 0. Why

Erik wrote a new strategy (SherPartners Strategy Playbook v1.0, 2026-12-02). The landing page copy is rewritten from it: the page now opens with the client's problem, explains the approach, and shows illustrative example problems. Content source: the claude.ai doc "SherPartners veebilehe sisu v2 (ET/EN)". **All copy you need is in §4 of this file.** Use it verbatim; do not rewrite or "improve" it.

## 1. What stays (do not change)

- Design, tokens, fonts, illustrations, variant A look, dark assessment band, 01–04 step row.
- Header: wordmark + `ET | EN` only, **no menu** (W-03).
- Contact = e-mail link only, obfuscated as now (W-07). No form.
- No price, no "About" section, no legal details. Privacy pages unchanged (they stay as they are until the legal entity data exists, W-05).
- Routing, i18n setup, SEO plumbing, CI and deploy workflows, 404, root redirect.

## 2. Structure changes

New section order:

1. Hero
2. Problem
3. **Approach** — new, anchor `#approach`
4. Services (`#services`)
5. Assessment (`#assessment`)
6. How we work
7. **Examples** — new, anchor `#examples`
8. Why SherPartners
9. Contact (`#contact`)
10. Footer

- **Remove** the Technology section (component, dictionary keys, styles). Its EU sentence moves to the intro of "Why SherPartners".
- **Hero:** one body paragraph (was two sentences of one paragraph, keep it one `<p>`). The secondary CTA now goes to `#assessment`, not `#services`.
- **Services:** remove the bold `lead` line and the section `intro`. Each card = illustration, title, one-sentence body, **6 bullets**. Same illustration order: process, automation, solutions, data.
- **Process:** remove `intro` and `tagline`. Step 4's title is longer ("Rakendame ja täiustame" / "Implement & evolve"), so check that the row still holds at 1024 px and wraps cleanly on mobile.
- **Approach (new):** heading + one paragraph on the left, three short statement cards on the right (stacked on mobile). Text-only, no illustration. Style the cards like existing light cards (border `--color-line`, white surface), small and quiet.
- **Examples (new):** heading + intro, then three cards. Each card has a title and three labelled rows: Situation / Possible solution / What we measure (labels in the locale). Desktop: three columns ≥1024 px, otherwise stacked. Use a small mono label style (as the eyebrow) for the row labels. The intro sentence that says these are illustrative **must stay visible** (not a tooltip, not small print).
- **Why:** add an intro paragraph under the heading.
- **Footer:** add the positioning line after the wordmark: `SherPartners · <positioning> · <slogan>`. Links unchanged: Services · Assessment · Contact · Privacy notice.
- Update `types.ts` to the new shape: drop `technology`, `services.intro`, `services.items[].lead`, `process.intro`, `process.tagline`; add `approach`, `examples`, `why.intro`, `footer.positioning`. Both locales must type-check.

## 3. Voice

Estonian copy now addresses the reader as **"teie"** (formal), not "sinu". This is already the case in §4. Check that no "sinu/sul/sind" remains anywhere in the ET UI (including alt text, meta and 404).

## 4. Copy

### 4.1 Meta

| | ET | EN |
|---|---|---|
| title | SherPartners \| Tööprotsesside hindamine, automatiseerimine ja tehisintellekt | SherPartners \| Business Process Optimisation, Automation & AI |
| description | Aitame ettevõtetel leida, kus tööaeg kaob, lihtsustada tööprotsesse ning rakendada automatiseerimist ja tehisintellekti seal, kus see loob ärilist väärtust. | We help businesses find where working time is lost, simplify processes, and apply automation and AI where they create real business value. |

### 4.2 Hero

**ET**
- eyebrow: Äri- ja tehnoloogiaefektiivsuse partner
- h1: Stop doing busywork. Start creating value.
- subtitle: Vähem rutiini. Rohkem väärtust. Targemalt töötavad ettevõtted.
- body: Aitame ettevõtetel leida ebaefektiivsust, lihtsustada tööprotsesse ja rakendada tehnoloogiat, et vähendada korduvat käsitööd ning anda inimestele rohkem aega sisuliseks väärtusloomeks. Alustame tegelikust ärivajadusest, mitte tehnoloogiast.
- primaryCta: Räägime teie ettevõtte võimalustest → `#contact`
- secondaryCta: Tutvu hindamisteenusega → `#assessment`
- imageAlt: Joonis: eraldi plokid liidetakse korrastatud süsteemiks

**EN**
- eyebrow: Business Efficiency & Technology Partner
- h1: Stop doing busywork. Start creating value.
- subtitle: Less routine. More value. Smarter businesses.
- body: We help businesses identify inefficiencies, simplify workflows and apply technology to reduce repetitive manual work, giving people more time for work that creates real value. We start with the business need, not the technology.
- primaryCta: Discuss your business needs → `#contact`
- secondaryCta: Explore the assessment → `#assessment`
- imageAlt: Drawing: separate blocks joined into an organised system

### 4.3 Problem

**ET**
- title: Teie inimesed on liiga väärtuslikud, et kulutada aega rutiinile.
- p1: Paljudes ettevõtetes kulub väärtuslik tööaeg endiselt korduvatele tegevustele: andmete sisestamisele, dokumentide kontrollimisele, info otsimisele, aruannete koostamisele ja eri süsteemide vahel liikumisele.
- p2: Need tegevused on vajalikud, kuid kõiki neid ei pea tegema käsitsi. Sageli ei ole probleem inimeste oskustes ega pühendumuses, vaid töökorralduses, vananenud protsessides ja süsteemides, mis ei toeta enam ettevõtte tegelikke vajadusi.
- p3: SherPartners aitab need kohad üles leida ja muudatused ellu viia.
- tagline: Vähendame rutiini, mitte inimeste väärtust.

**EN**
- title: Your people are too valuable for busywork.
- p1: In many businesses, valuable working hours are still spent on repetitive tasks: entering data, checking documents, searching for information, preparing reports and moving information between disconnected systems.
- p2: These activities may be necessary, but not all of them need to be done by hand. The problem is often not the people or their skills, but the way work is organised, and outdated processes and systems that no longer support the business.
- p3: SherPartners helps you find these opportunities and put the improvements into practice.
- tagline: We reduce routine work, not the value of people.

### 4.4 Approach (new)

**ET**
- title: Kõigepealt mõistame probleemi. Seejärel valime lahenduse.
- body: Me ei eelda, et iga ettevõte vajab uut tarkvara või tehisintellekti. Meie töö algab ärivajadusest ja lõpeb praktilise tulemusega.
- cards:
  1. Mõnikord piisab tööprotsessi muutmisest.
  2. Mõnikord aitab süsteemide ühendamine.
  3. Mõnikord loob suurima väärtuse automatiseerimine või tehisintellekt.

**EN**
- title: Understand the problem first. Then choose the right solution.
- body: We do not assume that every business needs new software or artificial intelligence. Our work starts with the business need and ends with a practical outcome.
- cards:
  1. Sometimes a process change is enough.
  2. Sometimes systems need to be connected.
  3. Sometimes automation or AI creates the greatest value.

### 4.5 Services

**ET** — title: Kuidas saame teie ettevõtet aidata?

1. **Äri- ja tööprotsesside optimeerimine** (`service-process`)
   body: Kaardistame tööprotsessid, selgitame välja kitsaskohad ja leiame võimalused tarbetu töö vähendamiseks.
   - Ärivajaduste ja probleemide analüüs
   - Kasutajate ja sidusrühmade intervjuud
   - Tööprotsesside kaardistamine
   - Käsitsi tehtava ja dubleeriva töö tuvastamine
   - Protsesside lihtsustamise ettepanekud
   - Muudatuste mõju hindamine
2. **Tehisintellekt ja automatiseerimine** (`service-automation`)
   body: Rakendame tehisintellekti ja automatiseerimist seal, kus need vähendavad käsitööd ja parandavad protsesside töökindlust.
   - Korduvate tegevuste automatiseerimine
   - Dokumentide ja andmete töötlemine
   - Süsteemide ühendamine
   - Tehisintellektil põhinevad töövood
   - Nutikad assistendid ja töövahendid
   - Inimese kontrolli ja kinnitust vajavad töövood
3. **Tarkvaralahendused ja digitaalsed töövahendid** (`service-solutions`)
   body: Arendame praktilisi lahendusi, mis lähtuvad ettevõtte tegelikust vajadusest ja sobituvad olemasoleva tehnoloogiaga.
   - Lahenduse kontseptsioon ja prototüüp
   - Tehnilise teostatavuse hindamine
   - Töötava prototüübi ehk POC-i loomine
   - Modulaarne tarkvaraarendus
   - Rakendusliidestel (API) põhinevad integratsioonid
   - Rakenduste edasiarendus ja haldus
4. **Andmehaldus ja analüütika** (`service-data`)
   body: Aitame muuta ettevõtte andmed korrastatuks, arusaadavaks ja otsustamisel kasutatavaks.
   - Andmete kogumine ja töötlemine
   - Andmete kvaliteedi hindamine
   - Andmeanalüüs ja mustrite tuvastamine
   - Juhtimisnäitajad ja mõõdikud
   - Korduvkasutatavad aruanded
   - Andmete visualiseerimine ja otsustamise toetamine

**EN** — title: How we help your business

1. **Business & Process Optimisation**
   body: We map business processes, identify bottlenecks and find opportunities to eliminate unnecessary work.
   - Business needs and problem analysis
   - User and stakeholder interviews
   - Process mapping
   - Identification of repetitive and duplicate work
   - Process simplification recommendations
   - Assessment of business impact
2. **AI & Intelligent Automation**
   body: We apply AI and automation where they reduce manual effort and make processes more reliable.
   - Automation of repetitive tasks
   - Document and data processing
   - System integration
   - AI-enabled workflows
   - Intelligent assistants and business tools
   - Human-in-the-loop workflows and approvals
3. **Digital Solutions & Software Development**
   body: We build practical solutions based on real business needs and designed to work with your existing technology.
   - Solution concepts and prototypes
   - Technical feasibility assessment
   - Proof of Concept (POC) development
   - Modular software development
   - API-based integrations
   - Application maintenance and evolution
4. **Data Management & Analytics**
   body: We help businesses make their data structured, understandable and useful for decision-making.
   - Data collection and processing
   - Data quality assessment
   - Data analysis and pattern discovery
   - Business metrics and KPIs
   - Reusable reporting
   - Data visualisation and decision support

### 4.6 Assessment

**ET**
- eyebrow: TASULINE ISESEISEV TEENUS
- title: Automatiseerimise ja efektiivsuse hindamine
- subSlogan: Find the inefficiencies. Unlock the opportunities. *(approved English sub-slogan on the ET page; mark it `lang="en"`)*
- intro: Kas teie ettevõttes kulub liiga palju aega tegevustele, mida võiks lihtsustada või automatiseerida? Hindamine selgitab välja, kus tekib tarbetu käsitöö, millised tööprotsessid vajavad muutmist ja millised lahendused võiksid anda mõõdetavat kasu.
- stepsTitle: Hindamise käigus
  1. Kaardistame valitud tööprotsessid.
  2. Räägime protsesside omanike ja kasutajatega.
  3. Tuvastame korduvad tegevused, kitsaskohad ja veakohad.
  4. Hindame automatiseerimise ja tehisintellekti kasutamise võimalusi.
  5. Võrdleme võimalikke lahendusi nende mõju ja keerukuse järgi.
  6. Koostame prioriseeritud tegevuskava.
- deliverablesTitle: Hindamise tulemusena saate
  - Ülevaate praegusest tööprotsessist
  - Tuvastatud ebaefektiivsused
  - Automatiseerimisvõimaluste nimekirja
  - Esialgse hinnangu ajavõidule ja majanduslikule mõjule koos eeldustega
  - Prioriseeritud soovitused
  - Ettepaneku järgmisteks sammudeks
- closing: Hindamine on iseseisev tasuline teenus ega kohusta tellima järgnevat arendusprojekti. Töö ulatus ja hind lepitakse kokku enne alustamist.
- cta: Küsi hindamise pakkumist (mailSubject unchanged: Hindamise pakkumine)

**EN**
- eyebrow: PAID STANDALONE SERVICE
- title: Automation & Efficiency Assessment
- subSlogan: Find the inefficiencies. Unlock the opportunities.
- intro: Is your business spending too much time on tasks that could be simplified or automated? The assessment identifies repetitive manual work, process bottlenecks and technology opportunities that could deliver measurable business value.
- stepsTitle: The assessment includes
  1. Mapping selected business processes.
  2. Interviewing process owners and users.
  3. Identifying repetitive tasks, bottlenecks and error-prone activities.
  4. Evaluating automation and AI opportunities.
  5. Comparing potential solutions by impact and complexity.
  6. Preparing a prioritised action plan.
- deliverablesTitle: You receive
  - An overview of the current process
  - The inefficiencies identified
  - A list of automation opportunities
  - An initial estimate of time savings and business impact, with assumptions stated
  - Prioritised recommendations
  - Suggested next steps
- closing: The assessment is a standalone paid service, with no obligation to commission a follow-on development project. Scope and fee are agreed before work begins.
- cta: Request an assessment proposal (mailSubject unchanged: Assessment proposal)

### 4.7 How we work

**ET** — title: Probleemist toimiva lahenduseni.
1. **Mõistame** — Kaardistame ärilise probleemi, tööprotsessi ja kasutajate tegelikud vajadused.
2. **Hindame** — Tuvastame võimalused, hindame nende mõju ja valime kõige mõistlikumad järgmised sammud.
3. **Valideerime** — Loome vajadusel prototüübi või töötava katsetuse, et kontrollida lahenduse toimivust enne suuremat investeeringut.
4. **Rakendame ja täiustame** — Viime kokkulepitud lahenduse kasutusse ja arendame seda vajadusel edasi.

**EN** — title: From business problem to working solution.
1. **Understand** — We explore the business challenge, current processes and users' actual needs.
2. **Assess** — We identify opportunities, evaluate their impact and prioritise the most valuable next steps.
3. **Validate** — Where appropriate, we build a prototype or Proof of Concept to test the solution before a larger investment.
4. **Implement & evolve** — We put the agreed solution into use and keep improving it where needed.

### 4.8 Examples (new)

Row labels — ET: Olukord · Võimalik lahendus · Mida mõõdame — EN: Situation · Possible solution · What we measure

**ET**
- title: Millised probleemid on lahendatavad?
- intro: Allpool on näitlikud olukorrad, mitte kliendilood. Tegelik lahendus ja selle mõju selguvad hindamise käigus.

1. **Tarnijaarvete käsitsi töötlemine**
   - Olukord: Arved saabuvad e-postiga PDF-ina. Töötaja sisestab andmed käsitsi ning võrdleb neid tellimuse ja kauba vastuvõtuga.
   - Võimalik lahendus: Arved kogutakse ühte postkasti, vajalikud väljad eraldatakse automaatselt ja neid kontrollitakse reeglite järgi. Erandid suunatakse inimesele, kes kinnitab lõpliku kande.
   - Mida mõõdame: töötlemisaeg arve kohta, käsitsi kontrolli vajavate arvete osakaal, vigade arv.
2. **Sama tellimus mitmes süsteemis**
   - Olukord: Tellimus tuleb e-kirja või Exceli failiga ning see sisestatakse majandustarkvarasse ja eraldi laotabelisse.
   - Võimalik lahendus: Tellimuse andmed loetakse sisse üks kord ja liiguvad süsteemide vahel liidese või failivahetuse kaudu. Olemasolevat süsteemi ei pea asendama.
   - Mida mõõdame: sisestuste arv tellimuse kohta, töötlemisaeg, parandamist vajavad tellimused.
3. **Käsitsi koostatav juhtimisaruanne**
   - Olukord: Iga kuu koondatakse andmed mitmest Exceli failist. Aruande koostamine võtab päevi ja sõltub ühest inimesest.
   - Võimalik lahendus: Andmed koondatakse automaatselt ühte vaatesse, mis uueneb ise. Inimese aeg kulub analüüsile, mitte kopeerimisele.
   - Mida mõõdame: aruande koostamise aeg, andmete ajakohasus, sõltuvus ühest inimesest.

**EN**
- title: What kind of problems can be solved?
- intro: These are illustrative situations, not client stories. The actual solution and its impact are established during the assessment.

1. **Manual processing of supplier invoices**
   - Situation: Invoices arrive by e-mail as PDFs. An employee enters the data by hand and checks it against the order and the goods received.
   - Possible solution: Invoices are collected in one mailbox, the required fields are extracted automatically and checked against rules. Exceptions go to a person, who approves the final entry.
   - What we measure: processing time per invoice, share of invoices needing manual review, number of errors.
2. **The same order in several systems**
   - Situation: An order arrives by e-mail or as an Excel file and is entered into the accounting software and a separate stock spreadsheet.
   - Possible solution: The order data is captured once and passed between systems through an interface or a file exchange. The existing system does not need to be replaced.
   - What we measure: entries per order, processing time, orders needing correction.
3. **A management report built by hand**
   - Situation: Every month, data is pulled together from several Excel files. The report takes days to prepare and depends on one person.
   - Possible solution: The data is combined automatically into one view that updates itself. People spend their time on analysis, not copying.
   - What we measure: time to produce the report, how current the data is, dependence on one person.

### 4.9 Why SherPartners

**ET**
- title: Miks SherPartners?
- intro: Arvestame Euroopa Liidu ja Euroopa Majanduspiirkonna asjakohaste andmekaitse- ja turvanõuetega. Konkreetsed nõuded ja vastutus lepitakse kokku iga projekti puhul eraldi.
- **Äri enne tehnoloogiat** — Me ei paku tehnoloogiat tehnoloogia pärast. Alustame probleemist ja soovitud tulemusest.
- **Praktiline ja mõõdetav lähenemine** — Keskendume tööaja, käsitöö, vigade ja protsesside tegelikule mõjule.
- **Mõistlikud investeeringud** — Eelistame väikeseid valideeritud samme suurtele ja ebamäärastele arendusprojektidele.
- **Tehnoloogiline paindlikkus** — Valime lahenduse vastavalt vajadusele, arvestades olemasolevaid süsteeme ja tulevasi võimalusi.
- **Inimeste kompetentsi väärtustamine** — Tehnoloogia peab vähendama tarbetut tööd ja andma inimestele rohkem võimalusi oma oskusi rakendada.

**EN**
- title: Why SherPartners?
- intro: We take relevant European Union and European Economic Area data protection and security requirements into account. Specific requirements and responsibilities are agreed for each project.
- **Business first** — We do not introduce technology for its own sake. We start with the business problem and the desired outcome.
- **Practical and measurable** — We focus on the actual impact on working time, manual effort, errors and process performance.
- **Sensible investment** — We prefer small, validated steps over large and uncertain development projects.
- **Technology independent** — We choose solutions based on business needs, existing systems and future requirements.
- **People and their potential** — Technology should remove unnecessary work and give people more room to apply their skills and experience.

### 4.10 Contact and footer

**ET**
- title: Alustame ühest küsimusest: kus teie ettevõte kaotab kõige rohkem aega?
- body: Kui teie ettevõttes on protsesse, mis võtavad liiga palju aega või nõuavad korduvat käsitööd, räägime neist. Esimene vestlus aitab hinnata, kas ja millist kasu võiks protsesside analüüs või automatiseerimine tuua.
- cta: Võta ühendust (mailto; the address stays visible as now)
- footer.positioning: Äri- ja tehnoloogiaefektiivsuse partner

**EN**
- title: Start with one question: where is your business losing time?
- body: If your business has processes that take too long or require repetitive manual work, let's talk about them. A first conversation helps establish whether process analysis or automation could create meaningful value.
- cta: Get in touch
- footer.positioning: Business Efficiency & Technology Partner

## 5. Checks

- `astro check` and `astro build` pass; CI green.
- ET page: no "sinu/sul/sind", no English except the slogan, the assessment sub-slogan (`lang="en"`) and "SherPartners".
- Every anchor and CTA works: hero → `#contact` and `#assessment`; footer links; language switch keeps `#approach` and `#examples` too.
- No horizontal scroll at 360 px. The hero primary CTA is visible in the first screen at 390×844.
- Report the total page height at 390 px **before and after** (S01 vs S02), with screenshots at 390 px and 1440 px of the two new sections.
- Heading order stays logical (one `h1`; section titles `h2`; card titles `h3`).

## 6. Git and delivery

- Branch `feat/s02-content` from `main`. Commits in English.
- Push and open a PR. **Do not merge** — Erik reviews first (merge deploys to sherpartners.ee).
- Report in `docs/reports/S02-report.md`: what changed, page height before/after, screenshots, deviations, open TODOs.
