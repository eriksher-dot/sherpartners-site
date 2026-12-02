import type { Dictionary } from './types';

// Landing-page copy is verbatim from docs/tasks/TASK-S02.md §4 (content v2, formal "teie" voice).
export const et: Dictionary = {
  htmlLang: 'et',
  ogLocale: 'et_EE',
  meta: {
    homeTitle: 'SherPartners | Tööprotsesside hindamine, automatiseerimine ja tehisintellekt',
    homeDescription:
      'Aitame ettevõtetel leida, kus tööaeg kaob, lihtsustada tööprotsesse ning rakendada automatiseerimist ja tehisintellekti seal, kus see loob ärilist väärtust.',
    privacyTitle: 'Privaatsusteade | SherPartners',
    privacyDescription: 'Kuidas SherPartners käsitleb isikuandmeid seoses selle veebilehega.',
  },
  a11y: {
    skipLink: 'Otse sisu juurde',
    languageNav: 'Keel',
    homeLink: 'SherPartners — avaleht',
    footerNav: 'Jaluse navigatsioon',
  },
  sectionLabels: {
    problem: 'Probleem',
    approach: 'Lähenemine',
    services: 'Teenused',
    assessment: 'Hindamisteenus',
    process: 'Tööviis',
    examples: 'Näited',
    why: 'Miks meie',
    contact: 'Kontakt',
  },
  hero: {
    eyebrow: 'Äri- ja tehnoloogiaefektiivsuse partner',
    slogan: 'Stop doing busywork. Start creating value.',
    subtitle: 'Vähem rutiini. Rohkem väärtust. Targemalt töötavad ettevõtted.',
    body: 'Aitame ettevõtetel leida ebaefektiivsust, lihtsustada tööprotsesse ja rakendada tehnoloogiat, et vähendada korduvat käsitööd ning anda inimestele rohkem aega sisuliseks väärtusloomeks. Alustame tegelikust ärivajadusest, mitte tehnoloogiast.',
    primaryCta: 'Räägime teie ettevõtte võimalustest',
    secondaryCta: 'Tutvuge hindamisteenusega',
    imageAlt: 'Joonis: eraldi plokid liidetakse korrastatud süsteemiks',
  },
  problem: {
    title: 'Teie inimesed on liiga väärtuslikud, et kulutada aega rutiinile.',
    paragraphs: [
      'Paljudes ettevõtetes kulub väärtuslik tööaeg endiselt korduvatele tegevustele: andmete sisestamisele, dokumentide kontrollimisele, info otsimisele, aruannete koostamisele ja eri süsteemide vahel liikumisele.',
      'Need tegevused on vajalikud, kuid kõiki neid ei pea tegema käsitsi. Sageli ei ole probleem inimeste oskustes ega pühendumuses, vaid töökorralduses, vananenud protsessides ja süsteemides, mis ei toeta enam ettevõtte tegelikke vajadusi.',
      'SherPartners aitab need kohad üles leida ja muudatused ellu viia.',
    ],
    tagline: 'Vähendame rutiini, mitte inimeste väärtust.',
  },
  approach: {
    title: 'Kõigepealt mõistame probleemi. Seejärel valime lahenduse.',
    body: 'Me ei eelda, et iga ettevõte vajab uut tarkvara või tehisintellekti. Meie töö algab ärivajadusest ja lõpeb praktilise tulemusega.',
    cards: [
      'Mõnikord piisab tööprotsessi muutmisest.',
      'Mõnikord aitab süsteemide ühendamine.',
      'Mõnikord loob suurima väärtuse automatiseerimine või tehisintellekt.',
    ],
  },
  services: {
    title: 'Kuidas saame teie ettevõtet aidata?',
    items: [
      {
        illustration: 'service-process',
        title: 'Äri- ja tööprotsesside optimeerimine',
        body: 'Kaardistame tööprotsessid, selgitame välja kitsaskohad ja leiame võimalused tarbetu töö vähendamiseks.',
        bullets: [
          'Ärivajaduste ja probleemide analüüs',
          'Kasutajate ja sidusrühmade intervjuud',
          'Tööprotsesside kaardistamine',
          'Käsitsi tehtava ja dubleeriva töö tuvastamine',
          'Protsesside lihtsustamise ettepanekud',
          'Muudatuste mõju hindamine',
        ],
      },
      {
        illustration: 'service-automation',
        title: 'Tehisintellekt ja automatiseerimine',
        body: 'Rakendame tehisintellekti ja automatiseerimist seal, kus need vähendavad käsitööd ja parandavad protsesside töökindlust.',
        bullets: [
          'Korduvate tegevuste automatiseerimine',
          'Dokumentide ja andmete töötlemine',
          'Süsteemide ühendamine',
          'Tehisintellektil põhinevad töövood',
          'Nutikad assistendid ja töövahendid',
          'Inimese kontrolli ja kinnitust vajavad töövood',
        ],
      },
      {
        illustration: 'service-solutions',
        title: 'Tarkvaralahendused ja digitaalsed töövahendid',
        body: 'Arendame praktilisi lahendusi, mis lähtuvad ettevõtte tegelikust vajadusest ja sobituvad olemasoleva tehnoloogiaga.',
        bullets: [
          'Lahenduse kontseptsioon ja prototüüp',
          'Tehnilise teostatavuse hindamine',
          'Töötava prototüübi ehk POC-i loomine',
          'Modulaarne tarkvaraarendus',
          'Rakendusliidestel (API) põhinevad integratsioonid',
          'Rakenduste edasiarendus ja haldus',
        ],
      },
      {
        illustration: 'service-data',
        title: 'Andmehaldus ja analüütika',
        body: 'Aitame muuta ettevõtte andmed korrastatuks, arusaadavaks ja otsustamisel kasutatavaks.',
        bullets: [
          'Andmete kogumine ja töötlemine',
          'Andmete kvaliteedi hindamine',
          'Andmeanalüüs ja mustrite tuvastamine',
          'Juhtimisnäitajad ja mõõdikud',
          'Korduvkasutatavad aruanded',
          'Andmete visualiseerimine ja otsustamise toetamine',
        ],
      },
    ],
  },
  assessment: {
    eyebrow: 'TASULINE ISESEISEV TEENUS',
    title: 'Automatiseerimise ja efektiivsuse hindamine',
    subSlogan: 'Find the inefficiencies. Unlock the opportunities.',
    intro:
      'Kas teie ettevõttes kulub liiga palju aega tegevustele, mida võiks lihtsustada või automatiseerida? Hindamine selgitab välja, kus tekib tarbetu käsitöö, millised tööprotsessid vajavad muutmist ja millised lahendused võiksid anda mõõdetavat kasu.',
    stepsTitle: 'Hindamise käigus',
    steps: [
      'Kaardistame valitud tööprotsessid.',
      'Räägime protsesside omanike ja kasutajatega.',
      'Tuvastame korduvad tegevused, kitsaskohad ja veakohad.',
      'Hindame automatiseerimise ja tehisintellekti kasutamise võimalusi.',
      'Võrdleme võimalikke lahendusi nende mõju ja keerukuse järgi.',
      'Koostame prioriseeritud tegevuskava.',
    ],
    deliverablesTitle: 'Hindamise tulemusena saate',
    deliverables: [
      'Ülevaate praegusest tööprotsessist',
      'Tuvastatud ebaefektiivsused',
      'Automatiseerimisvõimaluste nimekirja',
      'Esialgse hinnangu ajavõidule ja majanduslikule mõjule koos eeldustega',
      'Prioriseeritud soovitused',
      'Ettepaneku järgmisteks sammudeks',
    ],
    closing:
      'Hindamine on iseseisev tasuline teenus ega kohusta tellima järgnevat arendusprojekti. Töö ulatus ja hind lepitakse kokku enne alustamist.',
    cta: 'Küsige hindamise pakkumist',
    mailSubject: 'Hindamise pakkumine',
  },
  process: {
    title: 'Probleemist toimiva lahenduseni.',
    steps: [
      {
        title: 'Mõistame',
        body: 'Kaardistame ärilise probleemi, tööprotsessi ja kasutajate tegelikud vajadused.',
      },
      {
        title: 'Hindame',
        body: 'Tuvastame võimalused, hindame nende mõju ja valime kõige mõistlikumad järgmised sammud.',
      },
      {
        title: 'Valideerime',
        body: 'Loome vajadusel prototüübi või töötava katsetuse, et kontrollida lahenduse toimivust enne suuremat investeeringut.',
      },
      {
        title: 'Rakendame ja täiustame',
        body: 'Viime kokkulepitud lahenduse kasutusse ja arendame seda vajadusel edasi.',
      },
    ],
  },
  examples: {
    title: 'Millised probleemid on lahendatavad?',
    intro:
      'Allpool on näitlikud olukorrad, mitte kliendilood. Tegelik lahendus ja selle mõju selguvad hindamise käigus.',
    labels: { situation: 'Olukord', solution: 'Võimalik lahendus', measure: 'Mida mõõdame' },
    items: [
      {
        title: 'Tarnijaarvete käsitsi töötlemine',
        situation:
          'Arved saabuvad e-postiga PDF-ina. Töötaja sisestab andmed käsitsi ning võrdleb neid tellimuse ja kauba vastuvõtuga.',
        solution:
          'Arved kogutakse ühte postkasti, vajalikud väljad eraldatakse automaatselt ja neid kontrollitakse reeglite järgi. Erandid suunatakse inimesele, kes kinnitab lõpliku kande.',
        measure: 'töötlemisaeg arve kohta, käsitsi kontrolli vajavate arvete osakaal, vigade arv.',
      },
      {
        title: 'Sama tellimus mitmes süsteemis',
        situation:
          'Tellimus tuleb e-kirja või Exceli failiga ning see sisestatakse majandustarkvarasse ja eraldi laotabelisse.',
        solution:
          'Tellimuse andmed loetakse sisse üks kord ja liiguvad süsteemide vahel liidese või failivahetuse kaudu. Olemasolevat süsteemi ei pea asendama.',
        measure: 'sisestuste arv tellimuse kohta, töötlemisaeg, parandamist vajavad tellimused.',
      },
      {
        title: 'Käsitsi koostatav juhtimisaruanne',
        situation:
          'Iga kuu koondatakse andmed mitmest Exceli failist. Aruande koostamine võtab päevi ja sõltub ühest inimesest.',
        solution:
          'Andmed koondatakse automaatselt ühte vaatesse, mis uueneb ise. Inimese aeg kulub analüüsile, mitte kopeerimisele.',
        measure: 'aruande koostamise aeg, andmete ajakohasus, sõltuvus ühest inimesest.',
      },
    ],
  },
  why: {
    title: 'Miks SherPartners?',
    intro:
      'Arvestame Euroopa Liidu ja Euroopa Majanduspiirkonna asjakohaste andmekaitse- ja turvanõuetega. Konkreetsed nõuded ja vastutus lepitakse kokku iga projekti puhul eraldi.',
    items: [
      {
        title: 'Äri enne tehnoloogiat',
        body: 'Me ei paku tehnoloogiat tehnoloogia pärast. Alustame probleemist ja soovitud tulemusest.',
      },
      {
        title: 'Praktiline ja mõõdetav lähenemine',
        body: 'Keskendume tööaja, käsitöö, vigade ja protsesside tegelikule mõjule.',
      },
      {
        title: 'Mõistlikud investeeringud',
        body: 'Eelistame väikeseid valideeritud samme suurtele ja ebamäärastele arendusprojektidele.',
      },
      {
        title: 'Tehnoloogiline paindlikkus',
        body: 'Valime lahenduse vastavalt vajadusele, arvestades olemasolevaid süsteeme ja tulevasi võimalusi.',
      },
      {
        title: 'Inimeste kompetentsi väärtustamine',
        body: 'Tehnoloogia peab vähendama tarbetut tööd ja andma inimestele rohkem võimalusi oma oskusi rakendada.',
      },
    ],
  },
  contact: {
    title: 'Alustame ühest küsimusest: kus teie ettevõte kaotab kõige rohkem aega?',
    body: 'Kui teie ettevõttes on protsesse, mis võtavad liiga palju aega või nõuavad korduvat käsitööd, räägime neist. Esimene vestlus aitab hinnata, kas ja millist kasu võiks protsesside analüüs või automatiseerimine tuua.',
    cta: 'Võtke ühendust',
    emailFallback: 'erik [ät] sher.com',
  },
  footer: {
    positioning: 'Äri- ja tehnoloogiaefektiivsuse partner',
    services: 'Teenused',
    assessment: 'Hindamisteenus',
    contact: 'Kontakt',
    privacy: 'Privaatsusteade',
    copyright: (year) => `© ${year} SherPartners. Kõik õigused kaitstud.`,
  },
  privacy: {
    title: 'Privaatsusteade',
    updated: 'Viimati uuendatud: 1. detsember 2026',
    intro: 'See teade selgitab, kuidas käsitleme isikuandmeid seoses selle veebilehega.',
    controllerTitle: 'Vastutav töötleja',
    controller: [
      { label: 'Nimi', value: '[täpsustamisel]' },
      { label: 'Registrikood', value: '[täpsustamisel]' },
      { label: 'Aadress', value: '[täpsustamisel]' },
    ],
    cookiesTitle: 'Küpsised ja jälgimine',
    cookiesBody:
      'See veebileht ei kasuta küpsiseid, analüütikat ega muid jälgimisvahendeid ning sellel ei ole vorme.',
    emailTitle: 'Kui kirjutate meile',
    emailBody:
      'Kui saadate meile e-kirja, kasutame teie sõnumit ja kontaktandmeid ainult teile vastamiseks ja teie päringu käsitlemiseks.',
    retention: 'Säilitamise tähtaeg: [täpsustamisel]',
    hostingTitle: 'Majutus',
    hostingBody:
      'Veebilehte majutab GitHub Pages (GitHub, Inc.). Majutusteenuse pakkuja võib töödelda tehnilisi andmeid, näiteks IP-aadresse serveri logides.',
    hostingLink: 'GitHubi privaatsusteade',
    contactTitle: 'Kontakt',
    contactBody: 'Privaatsusega seotud küsimustes kirjutage meile:',
    backHome: 'Tagasi avalehele',
  },
};
