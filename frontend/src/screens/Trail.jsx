// The life of a box: given, returned, collected.
import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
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
      {problem && <p role="alert">{t(problem)}</p>}
      <ol>
        {events.map((line) => (
          <li key={line.at}>{t(`trail_${line.event}`)}<br /><strong>{date(line.at)}</strong></li>
        ))}
      </ol>
    </Layout>
  );
}
