// The frame around every screen: a strip on top for text size and language, then
// Back and Read aloud, then the page, and the bar with the main places below.
import { ArrowLeft } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../language.jsx";
import FloatText from "./FloatText.jsx";
import NavBar from "./NavBar.jsx";
import ReadAloud from "./ReadAloud.jsx";

const SIZES = [["18px", "A", "sizeNormal"], ["21px", "A+", "sizeLarge"], ["26px", "A++", "sizeLargest"]];
const showSize = (size) => { document.documentElement.style.fontSize = size; };
const savedSize = () => {
  const saved = localStorage.getItem("insuvaya.size");
  return SIZES.some(([value]) => value === saved) ? saved : SIZES[0][0];
};
showSize(savedSize());

const group = "flex rounded-2xl bg-mist p-0.5";
const choice = (on) => `min-h-12 min-w-12 rounded-xl px-2 font-semibold ${on ? "bg-navy text-white" : ""}`;

// hero is the text or picture right under the title. children go below it.
// nav is false on the family and pharmacy pages, which are not for patients.
export default function Layout({ title, back = "/", voice, voiceText, hero, nav = true, children }) {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const [size, setSize] = useState(savedSize);

  // Every page opens at the top, even when the last one was scrolled down.
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);

  function choose(next) {
    showSize(next);
    localStorage.setItem("insuvaya.size", next);
    setSize(next);
  }

  return (
    <div className="page page-in mx-auto flex min-h-dvh max-w-[30rem] flex-col">
      <div className="waves top-14" aria-hidden="true" />
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-b-[20px] border-b border-[#b9c8de] bg-white px-3 py-2 shadow-[0_4px_14px_#2a4a7a1f]">
        <div className={group} role="group" aria-label={t("textSize")}>
          {SIZES.map(([value, label, name]) => (
            <button key={value} type="button" className={choice(size === value)} aria-pressed={size === value}
                    aria-label={`${label} ${t(name)}`} onClick={() => choose(value)}>{label}</button>
          ))}
        </div>
        <div className={group} role="group" aria-label="ಭಾಷೆ / Language">
          {[["kn", "ಕನ್ನಡ"], ["en", "English"]].map(([code, name]) => (
            <button key={code} type="button" lang={code} className={choice(lang === code)} aria-pressed={lang === code}
                    onClick={() => setLang(code)}>{name}</button>
          ))}
        </div>
      </header>
      <div className="px-5 pt-4">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          {back
            ? <Button size="small" onClick={() => navigate(back)}><ArrowLeft aria-hidden="true" />{t("back")}</Button>
            : <p className="flex min-h-12 items-center font-bold">Insuvaya</p>}
          {voice && <ReadAloud key={`${voice}-${lang}`} voice={voice} text={voiceText} />}
        </div>
        <h1 key={title}><FloatText text={title} /></h1>
        {hero && <div className="mt-3">{hero}</div>}
      </div>
      <main className="rise grid flex-1 content-start gap-3 px-5 py-4">{children}</main>
      {nav && <NavBar />}
    </div>
  );
}
