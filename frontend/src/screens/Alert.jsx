// Opens when the person taps the reminder.
import { CalendarClock, Check, Store } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import NeedleBox from "../components/NeedleBox.jsx";
import Note from "../components/Note.jsx";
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
    <Layout title={t("alertTitle")} voice="alert"
            hero={<NeedleBox className="mx-auto w-40" fill={0.75} />}>
      <p>{lines.alert[lang]}</p>
      {note && <Note key={note} good={note !== "tryAgain"}>{t(note)}</Note>}
      <Button asChild variant="main"><Link to="/shops"><Store aria-hidden="true" />{t("findShop")}</Link></Button>
      <Button onClick={() => answer("returned")}><Check aria-hidden="true" />{t("iReturned")}</Button>
      <Button onClick={() => answer("tomorrow")}><CalendarClock aria-hidden="true" />{t("remindTomorrow")}</Button>
    </Layout>
  );
}
