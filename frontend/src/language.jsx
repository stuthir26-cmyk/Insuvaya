// Keeps the chosen language and gives every screen its words with t("key").
import i18n from "i18next";
import { createContext, useContext, useEffect, useState } from "react";
import { initReactI18next, useTranslation } from "react-i18next";

// Joins the word lists of all four teammates: siri.js, nimit.js and so on.
const words = { en: {}, kn: {} };
for (const file of Object.values(import.meta.glob("./text/*.js", { eager: true }))) {
  Object.assign(words.en, file.default.en);
  Object.assign(words.kn, file.default.kn);
}

// Empty until the person chooses a language on the first visit.
const saved = localStorage.getItem("insuvaya.lang");

i18n.use(initReactI18next).init({
  resources: { en: { translation: words.en }, kn: { translation: words.kn } },
  lng: saved || "en",
  fallbackLng: "en",
  initAsync: false,
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false }, // React already does this
});

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { t } = useTranslation();
  const [lang, setLang] = useState(saved);

  useEffect(() => {
    if (!lang) return;
    localStorage.setItem("insuvaya.lang", lang);
    document.documentElement.lang = lang;
    i18n.changeLanguage(lang);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
