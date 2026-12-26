// The family member opens this from the WhatsApp link and agrees.
import { useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";
import { turnOnNotifications } from "../notifications.js";
import lines from "../voice-lines.json";

export const path = "/helper/:token";

export default function HelperJoin() {
  const { token } = useParams();
  const { t, lang } = useLanguage();
  const [note, setNote] = useState("");

  async function join() {
    try {
      await turnOnNotifications(`/helper/${token}/join`, lang);
      setNote("remindOn");
    } catch (error) {
      if (error.status === 404) setNote("linkExpired");
      else setNote(["notSupported", "notAllowed"].includes(error.message) ? error.message : "tryAgain");
    }
  }

  return (
    <Layout title={t("helperTitle")} back={null} voice="helper">
      <p>{lines.helper[lang]}</p>
      <button onClick={join}>{t("helperAgree")}</button>
      {note && <p role="status" className="card">{t(note)}</p>}
    </Layout>
  );
}
