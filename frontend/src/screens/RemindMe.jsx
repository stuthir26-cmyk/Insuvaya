// Turn on reminders for this phone and for one family member.
import { Bell, BellOff, MessageCircle, RotateCw, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";
import { turnOnNotifications } from "../notifications.js";

export const path = "/remind-me";
const PHONE = "insuvaya.familyPhone"; // stays on this phone, never sent to us

export default function RemindMe() {
  const { t, lang } = useLanguage();
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [invite, setInvite] = useState("");
  const [number, setNumber] = useState(localStorage.getItem(PHONE) || "");

  // Runs one job and shows how it went.
  const run = (job, success) => async () => {
    try {
      await job();
      setNote(success);
    } catch (error) {
      setNote(["notSupported", "notAllowed"].includes(error.message) ? error.message : "tryAgain");
    }
  };

  async function makeInvite() {
    const { token } = await api("/helper/invite", { method: "POST" });
    const link = `${location.origin}/helper/${token}`;
    setInvite(`https://wa.me/?text=${encodeURIComponent(`${t("inviteText")} ${link}`)}`);
  }

  async function stopHelper() {
    await api("/helper/stop", { method: "POST" });
    setInvite("");
  }

  function saveNumber(event) {
    event.preventDefault();
    if (number) localStorage.setItem(PHONE, number);
    else localStorage.removeItem(PHONE);
    setSaved(true);
  }

  const good = ["remindOn", "inviteReady", "helperStopped"].includes(note);
  const blocked = note === "notAllowed";
  return (
    <Layout title={t("remindUs")} back="/my-box" voice="remind" hero={<p>{t("remindWhen")}</p>}>
      {note && <Note key={note} good={good}>{t(blocked ? "remindBlocked" : note)}</Note>}
      <Button variant="main" onClick={run(() => turnOnNotifications("/push/me", lang), "remindOn")}>
        {blocked ? <RotateCw aria-hidden="true" /> : <Bell aria-hidden="true" />}
        {t(blocked ? "homeRetry" : "remindMe")}
      </Button>
      {invite
        ? (
          <Button asChild>
            <a href={invite} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />{t("sendWhatsApp")}</a>
          </Button>
        )
        : <Button onClick={run(makeInvite, "inviteReady")}><Users aria-hidden="true" />{t("remindFamily")}</Button>}
      <Button onClick={run(stopHelper, "helperStopped")}><BellOff aria-hidden="true" />{t("stopFamily")}</Button>
      <form className="pearl mt-4 grid gap-3 rounded-[28px] p-5" onSubmit={saveNumber}>
        <h2><label htmlFor="family">{t("phoneTitle")}</label></h2>
        <p id="family-hint">{t("phoneHint")}</p>
        <input id="family" className="field" type="tel" pattern="[0-9+ ]*" aria-describedby="family-hint" value={number}
               onChange={(event) => { setNumber(event.target.value); setSaved(false); }} />
        <Button>{t("save")}</Button>
        {saved && <Note good>{t(number ? "phoneSaved" : "saved")}</Note>}
      </form>
    </Layout>
  );
}
