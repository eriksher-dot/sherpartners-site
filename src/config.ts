export const SITE_URL = 'https://sherpartners.ee';

export const locales = ['et', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'et';

/**
 * Public contact address (decision W-07). Stored in parts and reversed in the
 * HTML so the full address never appears as plain text; a small inline script
 * assembles it in the browser.
 */
export const CONTACT_EMAIL = { user: 'erik', domain: 'sher.com' } as const;

/** Equivalent pages in both locales, used for the language switch and hreflang. */
export const pagePaths = {
  home: { et: '/et/', en: '/en/' },
  privacy: { et: '/et/privaatsus/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pagePaths;

/** Landing-page sections after the hero, in page order. Section label numbers come from this. */
export const sectionOrder = [
  'problem',
  'approach',
  'services',
  'assessment',
  'process',
  'examples',
  'why',
  'contact',
] as const;
export type SectionKey = (typeof sectionOrder)[number];

/** Section anchors are identical in both locales so the language switch can keep them. */
export const anchors = {
  approach: 'approach',
  services: 'services',
  assessment: 'assessment',
  examples: 'examples',
  contact: 'contact',
} as const;
