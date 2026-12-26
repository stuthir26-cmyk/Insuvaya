// The life of a box: given, returned, collected.
import { Check, QrCode, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/trail";

export default function Trail() {
  const { t, lang } = useLanguage();
  const [events, setEvents] = useState();
  const [problem, setProblem] = useState("");

  const load = () => api("/trail").then(setEvents).catch((error) =>
    setProblem(error.status === 401 ? "homeNoBox" : "tryAgain"));
  useEffect(() => { load(); }, []);

  const date = (at) => new Date(at).toLocaleDateString(`${lang}-IN`, { day: "numeric", month: "long" });
  return (
    <Layout title={t("seeTrail")} back="/my-box" voice="trail">
      {!events && !problem && <p role="status">{t("thinking")}</p>}
      {problem && <Note>{t(problem)}</Note>}
      {problem === "homeNoBox" && (
        <Button asChild variant="main"><Link to="/scan"><QrCode aria-hidden="true" />{t("homeScan")}</Link></Button>
      )}
      {problem === "tryAgain" && (
        <Button variant="main" onClick={() => { setProblem(""); load(); }}><RotateCw aria-hidden="true" />{t("homeRetry")}</Button>
      )}
      {events?.length === 0 && <p>{t("trailNone")}</p>}
      {events?.length > 0 && (
        <ol className="pearl rounded-[20px] p-4">
          {events.map((line) => (
            <Reveal as="li" key={`${line.event}-${line.at}`}
                    className="relative pb-8 pl-14 before:absolute before:top-10 before:bottom-0 before:left-[18px] before:w-1 before:bg-blue last:pb-0 last:before:hidden">
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-blue text-white"><Check /></span>
              {t(`trail_${line.event}`)}<br /><strong>{date(line.at)}</strong>
            </Reveal>
          ))}
        </ol>
      )}
    </Layout>
  );
}
