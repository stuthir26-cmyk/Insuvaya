// Fixed help text. No server and no AI, so it cannot be changed by a chatbot.
// A doctor must approve these words before anyone uses the app.
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/help";

export default function PrickHelp() {
  const { t } = useLanguage();
  const familyPhone = localStorage.getItem("insuvaya.familyPhone");
  return (
    <Layout title={t("prickTitle")} voice="prick">
      <ol>
        <li>{t("prick1")}</li>
        <li>{t("prick2")}</li>
        <li>{t("prick3")}</li>
      </ol>
      <a className="button red" href="tel:108">{t("call108")}</a>
      <a className="button" target="_blank" rel="noreferrer"
         href="https://www.google.com/maps/search/?api=1&query=hospital+near+me">{t("hospital")}</a>
      {familyPhone && <a className="button light" href={`tel:${familyPhone}`}>{t("callFamily")}</a>}
      <p>{t("faint")}</p>
    </Layout>
  );
}
