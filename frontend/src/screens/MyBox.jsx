// Shows how full the box is, using Nimit's, Satya's and Stuthi's data.
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/my-box";

export default function MyBox() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [box, setBox] = useState();
  const [level, setLevel] = useState();
  const [discount, setDiscount] = useState();
  const [problem, setProblem] = useState("");

  useEffect(() => {
    api("/my-box").then(setBox).catch((error) =>
      setProblem(error.status === 401 ? "noBox" : "tryAgain"));
    // These two arrive with Satya's and Stuthi's parts. Until then, skip them.
    api("/reminders/status").then(setLevel).catch(() => {});
    api("/my-discount").then(setDiscount).catch(() => {});
  }, []);

  async function fullNow() {
    try {
      await api("/reminders/full-now", { method: "POST" });
      navigate("/alert");
    } catch {
      setProblem("tryAgain");
    }
  }

  const returned = box && box.status !== "given";
  return (
    <Layout title={t("myBox")} voice="mybox">
      {problem && <p role="alert">{t(problem)}</p>}
      {returned && <p className="card">{t("thankYou")}</p>}
      {discount?.code && (
        <p className="card">{t(discount.used ? "discountUsed" : "discountCode")}<br />
          <strong className="code">{discount.code}</strong></p>
      )}
      {box && !returned && (
        <>
          {level && (
            <>
              <p>{t("needlesUsed")}: <strong>{level.used} / {level.capacity}</strong></p>
              <progress max={level.capacity} value={level.used} aria-label={t("needlesUsed")} />
              <p>{level.due ? t("timeToReturn") : <>{t("daysLeft")}: <strong>{level.days_left}</strong></>}</p>
            </>
          )}
          <Link className="button" to="/shops">{t("findShop")}</Link>
          <Link className="button light" to="/remind-me">{t("remindUs")}</Link>
          <button className="light" onClick={fullNow}>{t("fullNow")}</button>
          <p>{t("keepSafe")}</p>
        </>
      )}
      {box && <Link className="button light" to="/trail">{t("seeTrail")}</Link>}
    </Layout>
  );
}
