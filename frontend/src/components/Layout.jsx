// The frame around every screen: silk at the top, pearl cards below, and
// Back, larger text, language and read aloud always in the same place.
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../language.jsx";
import FloatText from "./FloatText.jsx";
import ReadAloud from "./ReadAloud.jsx";

const SIZES = ["20px", "24px", "28px"];
const root = document.documentElement;
root.style.fontSize = localStorage.getItem("insuvaya.size") || SIZES[0];

function nextSize() {
  const size = SIZES[(SIZES.indexOf(root.style.fontSize) + 1) % SIZES.length];
  root.style.fontSize = size;
  localStorage.setItem("insuvaya.size", size);
}

// hero is what floats on the silk, under the title. children go below it.
export default function Layout({ title, back = "/", voice, voiceText, hero, children }) {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const other = lang === "kn" ? "en" : "kn";
  return (
    <div className="kolam page-in mx-auto flex min-h-dvh max-w-[30rem] flex-col">
      <div className="silk on-silk rounded-b-[32px] px-5 pt-3 pb-6">
        <div className="folds" aria-hidden="true" />
        {!back && (
          <p aria-hidden="true" className="ghost absolute top-14 left-0 text-[7rem] leading-none font-bold whitespace-nowrap text-white/[0.07]">
            Insuvaya
          </p>
        )}
        <header className="relative mb-4 flex flex-wrap items-center gap-2">
          {back
            ? (
              <Button size="small" onClick={() => navigate(back)}>
                <ArrowLeft aria-hidden="true" />{t("back")}
              </Button>
            )
            : <p className="font-bold">Insuvaya</p>}
          {/* These two stay on the right, in the same place on every screen. */}
          <div className="ml-auto flex flex-wrap gap-2">
            <Button size="small" onClick={nextSize}>{t("textSize")}</Button>
            <Button size="small" lang={other} onClick={() => setLang(other)}>
              {other === "en" ? "English" : "ಕನ್ನಡ"}
            </Button>
          </div>
        </header>
        <h1 key={title} className="hover-text relative"><FloatText text={title} /></h1>
        {hero && <div className="relative mt-4">{hero}</div>}
      </div>

      <main className="rise grid flex-1 content-start gap-4 px-5 py-6">{children}</main>

      {voice && (
        <div className="bg-mist px-5 py-3 shadow-[0_-6px_18px_#0a35401f] [@media(min-height:640px)]:sticky [@media(min-height:640px)]:bottom-0">
          <ReadAloud key={`${voice}-${lang}`} voice={voice} text={voiceText} />
        </div>
      )}
    </div>
  );
}
