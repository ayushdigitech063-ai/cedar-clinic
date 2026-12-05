import { createInstance, type i18n } from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import fr from "./locales/fr.json";
import ar from "./locales/ar.json";
import es from "./locales/es.json";
import { DEFAULT_LANGUAGE, getPreferredLanguage, rememberLanguage } from "./language-preference";
export { SUPPORTED_LANGUAGES } from "./language-preference";
export type { LanguageCode } from "./language-preference";

export function createSiteI18n() {
  const instance = createInstance();
  instance
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        fr: { translation: fr },
        ar: { translation: ar },
        es: { translation: es },
      },
      lng: DEFAULT_LANGUAGE,
      initAsync: false,
      fallbackLng: DEFAULT_LANGUAGE,
      supportedLngs: ["ar", "en", "fr", "es"],
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
  return instance;
}

// SSR and the first client render use English. Only explicit choices saved under
// the new key are restored; legacy forced-Arabic/browser-detected settings are ignored.
export function syncClientLanguage(instance: i18n) {
  // Allow deferred route hydration to finish before restoring a returning
  // visitor's selection, so SSR English and the first route render agree.
  let cancelled = false;
  let idleId: number | undefined;
  const frameId = requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const restore = () => {
        if (cancelled) return;
        try {
          void instance.changeLanguage(getPreferredLanguage(localStorage));
        } catch {
          void instance.changeLanguage(DEFAULT_LANGUAGE);
        }
      };
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(restore);
      else restore();
    });
  });
  const persist = (code: string) => {
    try {
      rememberLanguage(localStorage, code);
    } catch {
      // Storage unavailable — retain the selection for this visit.
    }
  };
  instance.on("languageChanged", persist);
  return () => {
    cancelled = true;
    cancelAnimationFrame(frameId);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    instance.off("languageChanged", persist);
  };
}
