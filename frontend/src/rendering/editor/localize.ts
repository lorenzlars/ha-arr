import de from './translations/de.json';
import en from './translations/en.json';
import type * as Types from '../../config/types';
import * as Localize from '../../translations/localize';

export const EDITOR_TRANSLATIONS: Record<string, Types.EditorTranslations> = { de, en };

export function getEditorTranslations(
  configLanguage: string | undefined,
  hassLocale: { language: string } | undefined,
): Types.EditorTranslations {
  const language = Localize.getEffectiveLanguage(
    configLanguage,
    hassLocale,
    Object.keys(EDITOR_TRANSLATIONS),
  );
  return EDITOR_TRANSLATIONS[language] ?? EDITOR_TRANSLATIONS[Localize.DEFAULT_LANGUAGE];
}

function camelCase(name: string): string {
  return name.replace(/_(\w)/g, (_match, letter: string) => letter.toUpperCase());
}

function lookup(strings: Types.EditorTranslations, key: string): string | undefined {
  return (strings as unknown as Record<string, string | undefined>)[key];
}

export function label(strings: Types.EditorTranslations, name: string): string {
  return lookup(strings, `${camelCase(name)}Label`) ?? name;
}

export function helper(strings: Types.EditorTranslations, name: string): string | undefined {
  return lookup(strings, `${camelCase(name)}Helper`);
}
