// Opens when someone scans the QR code on a box.
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, saveToken } from "../api.js";
import Layout from "../components/Layout.jsx";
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
    <Layout title={t("linkTitle")} voice="link">
      <p>{t("linkQuestion")}</p>
      <div className="stepper">
        <button className="light" onClick={() => setNeedles(Math.max(1, needles - 1))}>{t("less")}</button>
        <strong>{needles}</strong>
        <button className="light" onClick={() => setNeedles(Math.min(70, needles + 1))}>{t("more")}</button>
      </div>
      <button onClick={link}>{t("linkButton")}</button>
      {problem && <p role="alert">{t(problem)}</p>}
    </Layout>
  );
}
