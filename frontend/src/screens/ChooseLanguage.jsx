// The very first screen. It has no path because App.jsx shows it directly.
import { Button } from "@/components/ui/button";
import NeedleBox from "../components/NeedleBox.jsx";
import { useLanguage } from "../language.jsx";

export default function ChooseLanguage() {
  const { setLang } = useLanguage();
  return (
    <div className="page page-in mx-auto flex min-h-dvh max-w-[30rem] flex-col justify-center px-5 py-8">
      <div className="waves top-6" aria-hidden="true" />
      <div className="waves -bottom-6" aria-hidden="true" />
      <main className="rise">
        <p className="text-center text-title font-bold">Insuvaya</p>
        <NeedleBox className="mx-auto my-4 w-44" fill={0.5} />
        <h1 className="mb-5 text-center">
          <span lang="kn" className="block">ಭಾಷೆ ಆರಿಸಿ</span><span lang="en" className="block text-blue">Choose your language</span>
        </h1>
        <Button className="mb-4" lang="kn" onClick={() => setLang("kn")}>ಕನ್ನಡ</Button>
        <Button variant="dark" lang="en" onClick={() => setLang("en")}>English</Button>
      </main>
    </div>
  );
}
