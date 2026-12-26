// The very first screen. It has no path because App.jsx shows it directly.
import { useLanguage } from "../language.jsx";

export default function ChooseLanguage() {
  const { setLang } = useLanguage();
  return (
    <div className="page">
      <main>
        <h1>Insuvaya</h1>
        <p>ಭಾಷೆ ಆರಿಸಿ<br />Choose your language</p>
        <button onClick={() => setLang("kn")}>ಕನ್ನಡ</button>
        <button onClick={() => setLang("en")}>English</button>
      </main>
    </div>
  );
}
