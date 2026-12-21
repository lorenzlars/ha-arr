import de from './languages/de.json';
import en from './languages/en.json';
import type * as Types from '../config/types';

export const DEFAULT_LANGUAGE = 'en';

export const TRANSLATIONS: Record<string, Types.Translations> = { de, en };

export function resolveLanguage(
  candidate: string | undefined,
  available: ReadonlyArray<string>,
): string | undefined {
  if (!candidate) return undefined;
  const lower = candidate.toLowerCase();
  if (available.includes(lower)) return lower;
  const base = lower.split('-')[0];
  return available.includes(base) ? base : undefined;
}

export function getEffectiveLanguage(
  configLanguage: string | undefined,
  hassLocale: { language: string } | undefined,
  available: ReadonlyArray<string> = Object.keys(TRANSLATIONS),
): string {
  return (
    resolveLanguage(configLanguage, available) ??
    resolveLanguage(hassLocale?.language, available) ??
    DEFAULT_LANGUAGE
  );
}

export function getTranslations(language: string): Types.Translations {
  return TRANSLATIONS[language] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
