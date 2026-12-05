import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { DEFAULT_LANGUAGE, getPreferredLanguage, LANGUAGE_PREFERENCE_KEY, rememberLanguage } from "./language-preference";

describe("visitor language preference", () => {
  test("fresh visits default to English", () => {
    assert.equal(DEFAULT_LANGUAGE, "en");
    assert.equal(getPreferredLanguage({ getItem: () => null }), "en");
  });
  test("legacy forced Arabic does not override English", () => {
    assert.equal(getPreferredLanguage({ getItem: (key) => key === "i18nextLng" || key === "cedar_lang" ? "ar" : null }), "en");
  });
  test("explicit Arabic selection is remembered for later visits", () => {
    const values = new Map<string, string>();
    rememberLanguage({ setItem: (key, value) => { values.set(key, value); } }, "ar");
    assert.equal(values.get(LANGUAGE_PREFERENCE_KEY), "ar");
    assert.equal(getPreferredLanguage({ getItem: (key) => values.get(key) ?? null }), "ar");
  });
  test("switching back to English replaces the saved Arabic choice", () => {
    const values = new Map([[LANGUAGE_PREFERENCE_KEY, "ar"]]);
    rememberLanguage({ setItem: (key, value) => { values.set(key, value); } }, "en");
    assert.equal(getPreferredLanguage({ getItem: (key) => values.get(key) ?? null }), "en");
  });
  test("invalid or inaccessible preferences default to English", () => {
    assert.equal(getPreferredLanguage({ getItem: () => "invalid" }), "en");
    assert.equal(getPreferredLanguage({ getItem: () => { throw new Error("blocked"); } }), "en");
  });
});