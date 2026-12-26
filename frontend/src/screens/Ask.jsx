// The chatbot screen. All thinking happens on the server.
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/ask";

export default function Ask() {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [chat, setChat] = useState([]);
  const [busy, setBusy] = useState(false);

  async function ask(question) {
    if (!question.trim() || busy) return;
    setBusy(true);
    setText("");
    setChat((old) => [...old, { from: "me", text: question }]);
    try {
      const answer = await api("/chat", { body: { message: question, lang } });
      if (answer.opens === "/help") return navigate("/help");
      setChat((old) => [...old, { from: "app", text: answer.reply, opens: answer.opens }]);
    } catch {
      setChat((old) => [...old, { from: "app", text: t("tryAgain") }]);
    } finally {
      setBusy(false);
    }
  }

  const lastReply = chat.findLast((line) => line.from === "app")?.text;

  return (
    <Layout title={t("askTitle")} voice="ask" voiceText={lastReply}>
      <p>{t("askHint")}</p>
      {chat.length === 0 && ["example1", "example2"].map((key) => (
        <button key={key} className="light" onClick={() => ask(t(key))}>{t(key)}</button>
      ))}
      <div aria-live="polite">
        {chat.map((line, i) => (
          <div key={i} className={`bubble ${line.from}`}>
            {line.text}
            {line.opens && <Link className="button" to={line.opens}>{t("open")}</Link>}
          </div>
        ))}
        {busy && <p>{t("thinking")}</p>}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); ask(text); }}>
        <label htmlFor="question">{t("askBox")}</label>
        <input id="question" value={text} maxLength={300}
               onChange={(event) => setText(event.target.value)} />
        <button disabled={busy}>{t("send")}</button>
      </form>
    </Layout>
  );
}
