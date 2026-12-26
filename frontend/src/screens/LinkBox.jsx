// Opens when someone scans the QR code on a box.
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api, saveToken } from "../api.js";
import Layout from "../components/Layout.jsx";
import NeedleBox from "../components/NeedleBox.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/b/:code";

export default function LinkBox() {
  const { code } = useParams();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [needles, setNeedles] = useState(14);
  const [problem, setProblem] = useState("");

  async function link() {
    try {
      const box = await api(`/boxes/${code}/link`, { body: { needles_per_week: needles } });
      saveToken(box.token);
      navigate("/my-box");
    } catch (error) {
      if (error.status === 409) {
        // If it is already on this phone, just open it.
        const mine = await api("/my-box").catch(() => null);
        if (mine?.code === code.toUpperCase()) return navigate("/my-box");
      }
      setProblem({ 409: "linkTaken", 404: "linkUnknown" }[error.status] || "tryAgain");
    }
  }

  return (
    <Layout title={t("linkTitle")} voice="link"
            hero={<NeedleBox className="mx-auto w-44" fill={0} />}>
      <section className="pearl rounded-[20px] p-4">
        <h2 className="text-center">{t("linkQuestion")}</h2>
        <p className="my-3 text-center text-[2.4rem] leading-tight font-bold" aria-live="polite">{needles}</p>
        <div className="grid grid-cols-2 gap-3">
          <Button className="px-3" onClick={() => setNeedles(Math.max(1, needles - 1))}><Minus aria-hidden="true" />{t("less")}</Button>
          <Button className="px-3" onClick={() => setNeedles(Math.min(70, needles + 1))}><Plus aria-hidden="true" />{t("more")}</Button>
        </div>
      </section>
      {problem && <Note key={problem}>{t(problem)}</Note>}
      <Button variant="main" onClick={link}><ArrowRight aria-hidden="true" />{t("linkButton")}</Button>
    </Layout>
  );
}
