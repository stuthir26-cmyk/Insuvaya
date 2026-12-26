// The frame around every screen: Back, larger text, language and read aloud.
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../language.jsx";

// Satya adds ReadAloud.jsx later. Until then this list is empty.
const [readAloud] = Object.values(import.meta.glob("./ReadAloud.jsx", { eager: true }));
const ReadAloud = readAloud?.default;

const SIZES = ["20px", "24px", "28px"];
const root = document.documentElement;
root.style.fontSize = localStorage.getItem("insuvaya.size") || SIZES[0];

function nextSize() {
  const size = SIZES[(SIZES.indexOf(root.style.fontSize) + 1) % SIZES.length];
  root.style.fontSize = size;
  localStorage.setItem("insuvaya.size", size);
}

export default function Layout({ title, back = "/", voice, voiceText, children }) {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  return (
    <div className="page">
      <header>
        {back && <button className="small" onClick={() => navigate(back)}>{t("back")}</button>}
        <button className="small" onClick={nextSize}>{t("textSize")}</button>
        <button className="small" onClick={() => setLang(lang === "kn" ? "en" : "kn")}>
          {lang === "kn" ? "English" : "ಕನ್ನಡ"}
        </button>
      </header>
      <main>
        <h1>{title}</h1>
        {children}
      </main>
      {ReadAloud && voice && <ReadAloud voice={voice} text={voiceText} />}
    </div>
  );
}
