// Four big buttons and nothing else.
import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/";

export default function Home() {
  const { t } = useLanguage();
  return (
    <Layout title={t("homeTitle")} back={null} voice="home">
      <Link className="button" to="/my-box">{t("myBox")}</Link>
      <Link className="button light" to="/shops">{t("returnBox")}</Link>
      <Link className="button light" to="/ask">{t("askQuestion")}</Link>
      <Link className="button red" to="/help">{t("pricked")}</Link>
    </Layout>
  );
}
