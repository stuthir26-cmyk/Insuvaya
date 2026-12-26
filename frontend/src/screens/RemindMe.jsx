// Turn on reminders for this phone and for one family member.
import { useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";
import { turnOnNotifications } from "../notifications.js";

export const path = "/remind-me";
const PHONE = "insuvaya.familyPhone"; // stays on this phone, never sent to us

export default function RemindMe() {
  const { t, lang } = useLanguage();
  const [note, setNote] = useState("");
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
    setNote("saved");
  }

  return (
    <Layout title={t("remindUs")} back="/my-box" voice="remind">
      {note && <p role="status" className="card">{t(note)}</p>}
      <button onClick={run(() => turnOnNotifications("/push/me", lang), "remindOn")}>{t("remindMe")}</button>
      {invite
        ? <a className="button" href={invite} target="_blank" rel="noreferrer">{t("sendWhatsApp")}</a>
        : <button className="light" onClick={run(makeInvite, "inviteReady")}>{t("remindFamily")}</button>}
      <button className="light" onClick={run(stopHelper, "helperStopped")}>{t("stopFamily")}</button>
      <form onSubmit={saveNumber}>
        <label htmlFor="family">{t("familyNumber")}</label>
        <input id="family" type="tel" pattern="[0-9+ ]*" value={number}
               onChange={(event) => setNumber(event.target.value)} />
        <button className="light">{t("save")}</button>
      </form>
    </Layout>
  );
}
