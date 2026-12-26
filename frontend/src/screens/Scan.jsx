// Scan the square code on a box to link it to this phone.
import { ArrowRight, Camera, RotateCw } from "lucide-react";
import { Suspense, lazy, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { boxCode } from "../boxCode.js";
import sampleCode from "../assets/sample-code.svg";
import Layout from "../components/Layout.jsx";
import NeedleBox from "../components/NeedleBox.jsx";
import ScanFrame from "../components/ScanFrame.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";

const CodeScanner = lazy(() => import("../components/CodeScanner.jsx"));

export const path = "/scan";

export default function Scan() {
  const { t } = useLanguage();
  const [camera, setCamera] = useState(false);
  const [problem, setProblem] = useState("");
  const [typed, setTyped] = useState("");
  const [code, setCode] = useState("");

  function check(text) {
    const found = boxCode(text);
    if (found) { setCode(found); setCamera(false); }
    setProblem(found ? "" : "scanInvalid");
  }
  function openCamera() {
    setProblem("");
    setCamera(true);
  }

  function cameraFailed(kind) {
    setCamera(false);
    setProblem(kind === "permission-denied" ? "scanDenied" : "scanNoCamera");
  }

  if (code) {
    return (
      <Layout key="found" title={t("scanFound")} hero={<NeedleBox className="mx-auto w-44" tick />}>
        <p className="text-center text-title font-bold tracking-wider">{code}</p>
        <Button asChild variant="main">
          <Link to={`/b/${code}`}><ArrowRight aria-hidden="true" />{t("scanContinue")}</Link>
        </Button>
      </Layout>
    );
  }

  return (
    <Layout title={t("scanTitle")} voice="scan"
            hero={camera
              ? (
                <Suspense fallback={<p>{t("thinking")}</p>}>
                  <CodeScanner onText={check} onProblem={cameraFailed} />
                </Suspense>
              )
              : (
                <>
                  <p>{t("scanHint")}</p>
                  <button type="button" aria-label={t("scanOpen")} onClick={openCamera}
                          className="camera-view relative mx-auto mt-4 grid aspect-square w-[72%] max-w-72 place-items-center rounded-[24px]">
                    <img src={sampleCode} alt="" className="w-[42%] rounded-md shadow-[0_4px_18px_#00000040]" />
                    <ScanFrame />
                  </button>
                </>
              )}>
      {problem && <Note key={problem}>{t(problem)}</Note>}
      {!camera && (
        <Button variant="main" onClick={openCamera}>
          {problem ? <RotateCw aria-hidden="true" /> : <Camera aria-hidden="true" />}
          {t(problem ? "homeRetry" : "scanOpen")}
        </Button>
      )}
      <form className="grid gap-3" onSubmit={(event) => { event.preventDefault(); check(typed); }}>
        <label htmlFor="code">{t("scanTyped")}</label>
        <input id="code" className="field uppercase" required autoComplete="off" value={typed}
               onChange={(event) => setTyped(event.target.value)} />
        <Button>{t("scanUse")}</Button>
      </form>
    </Layout>
  );
}
