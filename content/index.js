import en from './content.en.json';
import hi from './content.hi.json';

/**
 * Single source of truth for every user-facing string in the app.
 *
 * Components never hardcode copy — they receive a slice of one of these
 * dictionaries as props. Adding a language means adding a JSON file with the
 * same key shape and registering it in `dictionaries` below; no component
 * needs to change.
 */
const dictionaries = { en, hi };

export const DEFAULT_LOCALE = 'en';

export const LOCALES = Object.entries(dictionaries).map(([code, dict]) => ({
  code,
  name: dict.meta.localeName,
  short: dict.meta.localeShort,
}));

export function getContent(locale) {
  return dictionaries[locale] || dictionaries[DEFAULT_LOCALE];
}

export function isSupportedLocale(locale) {
  return Object.prototype.hasOwnProperty.call(dictionaries, locale);
}

export default dictionaries;
