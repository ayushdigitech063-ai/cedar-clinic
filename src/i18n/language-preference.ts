export const DEFAULT_LANGUAGE = "en";
export const LANGUAGE_PREFERENCE_KEY = "cedar_language_choice";
export const SUPPORTED_LANGUAGES = [
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export function getPreferredLanguage(storage: Pick<Storage, "getItem">): LanguageCode {
  try {
    const saved = storage.getItem(LANGUAGE_PREFERENCE_KEY);
    return SUPPORTED_LANGUAGES.find(({ code }) => code === saved)?.code ?? DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function rememberLanguage(storage: Pick<Storage, "setItem">, code: string) {
  if (!SUPPORTED_LANGUAGES.some((language) => language.code === code)) return;
  try {
    storage.setItem(LANGUAGE_PREFERENCE_KEY, code);
  } catch {
    // Language switching still works when browser storage is unavailable.
  }
}