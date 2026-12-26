// Keeps the chosen language and gives every screen its words with t("key").
import { createContext, useContext, useEffect, useState } from "react";

// Joins the word lists of all four teammates: siri.js, nimit.js and so on.
const words = { en: {}, kn: {} };
for (const file of Object.values(import.meta.glob("./text/*.js", { eager: true }))) {
  Object.assign(words.en, file.default.en);
  Object.assign(words.kn, file.default.kn);
}

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("insuvaya.lang"));

  useEffect(() => {
    if (!lang) return;
    localStorage.setItem("insuvaya.lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => words[lang]?.[key] ?? words.en[key] ?? key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
