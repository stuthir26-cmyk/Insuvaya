// Turn on reminders for this phone and for one family member.
import { Bell, BellOff, CalendarDays, MessageCircle, RotateCw, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";
import { notificationsAreOn, turnOffNotifications, turnOnNotifications } from "../notifications.js";
import { readBox } from "../readBox.js";

export const path = "/remind-me";
const PHONE = "insuvaya.familyPhone"; // stays on this phone, never sent to us

export default function RemindMe() {
  const { t, lang } = useLanguage();
  const [note, setNote] = useState("");
  const [on, setOn] = useState(false);
  const [box, setBox] = useState({});
  const [today] = useState(() => Date.now());
  const [saved, setSaved] = useState(false);
  const [invite, setInvite] = useState("");
  const [number, setNumber] = useState(localStorage.getItem(PHONE) || "");

  useEffect(() => {
    readBox().then(setBox);
    notificationsAreOn().then(setOn).catch(() => {});
  }, []);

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

  async function toggle() {
    if (on) await turnOffNotifications();
    else await turnOnNotifications("/push/me", lang);
    setOn(!on);
  }

  const good = ["remindOn", "remindStopped", "inviteReady", "helperStopped"].includes(note);
  const blocked = note === "notAllowed";
  const { level } = box;
  const day = level && new Date(today + level.days_left * 86400000)
    .toLocaleDateString(`${lang}-IN`, { weekday: "long", day: "numeric", month: "long" });

  return (
    <Layout title={t("remindUs")} back="/my-box" voice="remind" hero={<p>{t("remindWhen")}</p>}>
      {level && (
        <p className="pearl flex items-center gap-4 rounded-[20px] p-4">
          <CalendarDays aria-hidden="true" className="size-9 shrink-0 text-blue" />
          {level.due ? <strong>{t("remindDueNow")}</strong> : <span>{t("remindDate")}<br /><strong>{day}</strong></span>}
        </p>
      )}
      {note && <Note key={note} good={good}>{t(blocked ? "remindBlocked" : note)}</Note>}
      {blocked
        ? <Button variant="main" onClick={run(toggle, "remindOn")}><RotateCw aria-hidden="true" />{t("homeRetry")}</Button>
        : (
          <Button variant="dark" role="switch" aria-checked={on} className="justify-between text-left"
                  onClick={run(toggle, on ? "remindStopped" : "remindOn")}>
            <Bell aria-hidden="true" /><span className="flex-1">{t(on ? "remindOnLabel" : "remindOffLabel")}</span>
            <span aria-hidden="true" className={`flex h-9 w-16 shrink-0 rounded-full p-1 transition-colors ${on ? "bg-blue" : "bg-line"}`}>
              <span className={`size-7 rounded-full bg-white transition-transform ${on ? "translate-x-7" : ""}`} />
            </span>
          </Button>
        )}

      <h2 className="mt-3">{t("familyTitle")}</h2>
      {invite
        ? (
          <Button asChild variant="main">
            <a href={invite} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />{t("sendWhatsApp")}</a>
          </Button>
        )
        : <Button onClick={run(makeInvite, "inviteReady")}><Users aria-hidden="true" />{t("remindFamily")}</Button>}
      <Button onClick={run(stopHelper, "helperStopped")}><BellOff aria-hidden="true" />{t("stopFamily")}</Button>
      <form className="pearl grid gap-3 rounded-[20px] p-4" onSubmit={saveNumber}>
        <h2><label htmlFor="family">{t("phoneTitle")}</label></h2>
        <p id="family-hint">{t("phoneHint")}</p>
        <input id="family" className="field" type="tel" pattern="[0-9+ ]*" aria-describedby="family-hint" value={number}
               onChange={(event) => { setNumber(event.target.value); setSaved(false); }} />
        <Button>{t("save")}</Button>
        {saved && <Note good>{t(number ? "phoneSaved" : "saved")}</Note>}
      </form>
      <Button asChild><Link to="/example-reminder"><MessageCircle aria-hidden="true" />{t("messageSee")}</Link></Button>
    </Layout>
  );
}
