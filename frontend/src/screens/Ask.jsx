// The chatbot screen. All thinking happens on the server.
import { MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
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

  const end = useRef(null);
  useEffect(() => {
    if (chat.length) end.current.scrollIntoView({ block: "center" });
  }, [chat, busy]);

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
    <Layout title={t("askTitle")} voice="ask" voiceText={lastReply} hero={<p>{t("askHint")}</p>}>
      {chat.length === 0 && <h2>{t("askTry")}</h2>}
      {chat.length === 0 && ["example1", "example2"].map((key) => (
        <Button key={key} onClick={() => ask(t(key))}><MessageCircle aria-hidden="true" />{t(key)}</Button>
      ))}
      <div aria-live="polite" className="grid gap-4 empty:hidden">
        {chat.map((line, i) => (
          <div key={i} className={`shown max-w-[88%] rounded-[20px] p-4 ${line.from === "me"
            ? "ml-auto rounded-br-md bg-blue text-white" : "pearl mr-auto rounded-bl-md"}`}>
            {line.text}
            {line.opens && <Button asChild className="mt-3"><Link to={line.opens}>{t("open")}</Link></Button>}
          </div>
        ))}
        {busy && (
          <p className="flex items-center gap-3">
            <span className="typing flex gap-1" aria-hidden="true">
              <i className="size-3 rounded-full bg-blue" /><i className="size-3 rounded-full bg-blue" /><i className="size-3 rounded-full bg-blue" />
            </span>
            {t("thinking")}
          </p>
        )}
      </div>
      <form ref={end} className="grid gap-3" onSubmit={(event) => { event.preventDefault(); ask(text); }}>
        <label htmlFor="question">{t("askBox")}</label>
        <input id="question" className="field" value={text} maxLength={300}
               onChange={(event) => setText(event.target.value)} />
        <Button variant="main" disabled={busy}><Send aria-hidden="true" />{t("send")}</Button>
      </form>
    </Layout>
  );
}
