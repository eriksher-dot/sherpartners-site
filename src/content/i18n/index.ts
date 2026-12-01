import type { Locale } from '../../config';
import type { Dictionary } from './types';
import { et } from './et';
import { en } from './en';

const dictionaries: Record<Locale, Dictionary> = { et, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
