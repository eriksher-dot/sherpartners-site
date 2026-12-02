import type { SectionKey } from '../../config';

/**
 * Shape of a locale dictionary. Both `et.ts` and `en.ts` are typed as
 * `Dictionary`, so `astro check` fails if either misses or adds a key.
 */
export interface Dictionary {
  htmlLang: string;
  ogLocale: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    privacyDescription: string;
  };
  a11y: {
    skipLink: string;
    languageNav: string;
    homeLink: string;
    footerNav: string;
  };
  /** Decorative section labels (numbered from `sectionOrder` in config.ts). */
  sectionLabels: Record<SectionKey, string>;
  hero: {
    eyebrow: string;
    slogan: string;
    subtitle: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  problem: {
    title: string;
    paragraphs: string[];
    tagline: string;
  };
  approach: {
    title: string;
    body: string;
    cards: string[];
  };
  services: {
    title: string;
    items: {
      illustration: 'service-process' | 'service-automation' | 'service-solutions' | 'service-data';
      title: string;
      body: string;
      bullets: string[];
    }[];
  };
  assessment: {
    eyebrow: string;
    title: string;
    subSlogan: string;
    intro: string;
    stepsTitle: string;
    steps: string[];
    deliverablesTitle: string;
    deliverables: string[];
    closing: string;
    cta: string;
    mailSubject: string;
  };
  process: {
    title: string;
    steps: { title: string; body: string }[];
  };
  examples: {
    title: string;
    intro: string;
    labels: { situation: string; solution: string; measure: string };
    items: { title: string; situation: string; solution: string; measure: string }[];
  };
  why: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  contact: {
    title: string;
    body: string;
    cta: string;
    emailFallback: string;
  };
  footer: {
    positioning: string;
    services: string;
    assessment: string;
    contact: string;
    privacy: string;
    copyright: (year: number) => string;
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    controllerTitle: string;
    controller: { label: string; value: string }[];
    cookiesTitle: string;
    cookiesBody: string;
    emailTitle: string;
    emailBody: string;
    retention: string;
    hostingTitle: string;
    hostingBody: string;
    hostingLink: string;
    contactTitle: string;
    contactBody: string;
    backHome: string;
  };
}
