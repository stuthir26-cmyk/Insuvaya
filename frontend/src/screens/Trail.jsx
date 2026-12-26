// The life of a box: given, returned, collected.
import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/trail";

export default function Trail() {
  const { t, lang } = useLanguage();
  const [events, setEvents] = useState([]);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    api("/trail").then(setEvents).catch((error) =>
      setProblem(error.status === 401 ? "noBox" : "tryAgain"));
  }, []);

  const date = (at) => new Date(at).toLocaleDateString(`${lang}-IN`, { day: "numeric", month: "long" });
  return (
    <Layout title={t("seeTrail")} back="/my-box" voice="trail">
      {problem && <Note>{t(problem)}</Note>}
      <ol className="ml-3 border-l-4 border-tide">
        {events.map((line) => (
          <Reveal as="li" className="relative pb-8 pl-7 last:pb-0" key={`${line.event}-${line.at}`}>
            <span aria-hidden="true" className="gold absolute top-1 -left-[14px] size-6 rounded-full" />
            {t(`trail_${line.event}`)}<br /><strong>{date(line.at)}</strong>
          </Reveal>
        ))}
      </ol>
    </Layout>
  );
}
