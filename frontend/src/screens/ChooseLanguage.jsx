// The very first screen. It has no path because App.jsx shows it directly.
import { Button } from "@/components/ui/button";
import NeedleBox from "../components/NeedleBox.jsx";
import { useLanguage } from "../language.jsx";

export default function ChooseLanguage() {
  const { setLang } = useLanguage();
  return (
    <div className="silk on-silk page-in mx-auto flex min-h-dvh max-w-[30rem] flex-col justify-center px-5 py-8">
      <div className="folds" aria-hidden="true" />
      <NeedleBox className="relative mx-auto mb-6 w-44" fill={0.5} />
      <main className="rise relative">
        <h1 className="text-center">Insuvaya</h1>
        <p className="mt-2 mb-6 text-center"><span lang="kn">ಭಾಷೆ ಆರಿಸಿ</span><br /><span lang="en">Choose your language</span></p>
        <Button className="mb-4 justify-center" lang="kn" onClick={() => setLang("kn")}>ಕನ್ನಡ</Button>
        <Button className="justify-center" lang="en" onClick={() => setLang("en")}>English</Button>
      </main>
    </div>
  );
}
