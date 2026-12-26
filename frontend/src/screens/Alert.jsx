// Opens when the person taps the reminder.
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";
import lines from "../voice-lines.json";

export const path = "/alert";

export default function Alert() {
  const { t, lang } = useLanguage();
  const [note, setNote] = useState("");

  async function answer(choice) {
    try {
      await api(`/reminders/${choice}`, { method: "POST" });
      setNote(choice);
    } catch {
      setNote("tryAgain");
    }
  }

  return (
    <Layout title={t("alertTitle")} voice="alert">
      <p className="card">{lines.alert[lang]}</p>
      <Link className="button" to="/shops">{t("findShop")}</Link>
      <button className="light" onClick={() => answer("returned")}>{t("iReturned")}</button>
      <button className="light" onClick={() => answer("tomorrow")}>{t("remindTomorrow")}</button>
      {note && <p role="status">{t(note)}</p>}
    </Layout>
  );
}
