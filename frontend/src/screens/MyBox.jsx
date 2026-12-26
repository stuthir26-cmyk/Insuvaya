// How full the box is and what to do next, using Nimit's, Satya's and Stuthi's data.
import { Bell, CalendarClock, Check, PackageCheck, QrCode, RotateCw, Route, ShieldCheck, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import BoxStatus from "../components/BoxStatus.jsx";
import Discount from "../components/Discount.jsx";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";
import { readBox } from "../readBox.js";

export const path = "/my-box";

export default function MyBox() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [box, setBox] = useState({ state: "loading" });
  const [discount, setDiscount] = useState();
  const [note, setNote] = useState("");

  useEffect(() => {
    readBox().then(setBox);
    api("/my-discount").then(setDiscount).catch(() => {}); // most people have none yet
  }, []);
  const retry = () => { setBox({ state: "loading" }); readBox().then(setBox); };

  // choice is returned, tomorrow or full-now
  async function tell(choice) {
    try {
      await api(`/reminders/${choice}`, { method: "POST" });
      if (choice === "full-now") navigate("/alert");
      else setNote(choice);
    } catch {
      setNote("tryAgain");
    }
  }

  const { state, level } = box;
  return (
    <Layout title={t("myBox")} voice="mybox" hero={<BoxStatus box={box} bar />}>
      {note && <Note key={note} good={note !== "tryAgain"}>{t(note)}</Note>}
      {discount?.code && <Discount {...discount} />}
      {(state === "offline" || state === "problem") && (
        <Button variant="main" onClick={retry}><RotateCw aria-hidden="true" />{t("homeRetry")}</Button>
      )}
      {state === "noBox" && (
        <Button asChild variant="main"><Link to="/scan"><QrCode aria-hidden="true" />{t("homeScan")}</Link></Button>
      )}
      {state === "linked" && (
        <>
          <Button asChild variant="main"><Link to="/shops"><Store aria-hidden="true" />{t("findShop")}</Link></Button>
          <Button onClick={() => tell("returned")}><Check aria-hidden="true" />{t("iReturned")}</Button>
          {level.due
            ? <Button onClick={() => tell("tomorrow")}><CalendarClock aria-hidden="true" />{t("remindTomorrow")}</Button>
            : <Button onClick={() => tell("full-now")}><PackageCheck aria-hidden="true" />{t("fullNow")}</Button>}
          <Button asChild><Link to="/remind-me"><Bell aria-hidden="true" />{t("remindUs")}</Link></Button>
        </>
      )}
      {(state === "linked" || state === "returned") && (
        <Button asChild><Link to="/trail"><Route aria-hidden="true" />{t("seeTrail")}</Link></Button>
      )}
      {state === "linked" && (
        <p className="flex items-center gap-3"><ShieldCheck aria-hidden="true" className="size-[1.4em] shrink-0 text-blue" />{t("keepSafe")}</p>
      )}
    </Layout>
  );
}
