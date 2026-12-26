// The family member opens this from the WhatsApp link and agrees.
import { Bell } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "../components/Layout.jsx";
import NeedleBox from "../components/NeedleBox.jsx";
import Note from "../components/Note.jsx";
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
    <Layout title={t("helperTitle")} back={null} nav={false} voice="helper"
            hero={<NeedleBox className="mx-auto w-48" fill={0.75} />}>
      <p>{lines.helper[lang]}</p>
      {note && <Note key={note} good={note === "remindOn"}>{t(note === "notAllowed" ? "remindBlocked" : note)}</Note>}
      <Button variant="main" onClick={join}>
        <Bell aria-hidden="true" />{t(note === "notAllowed" ? "homeRetry" : "helperAgree")}
      </Button>
    </Layout>
  );
}
