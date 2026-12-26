// The box and how full it is, then the four big buttons.
import { MessageCircle, Package, QrCode, RotateCw, Store, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BoxStatus from "../components/BoxStatus.jsx";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";
import { readBox } from "../readBox.js";

export const path = "/";

export default function Home() {
  const { t } = useLanguage();
  const [box, setBox] = useState({ state: "loading" });

  useEffect(() => { readBox().then(setBox); }, []);
  const retry = () => { setBox({ state: "loading" }); readBox().then(setBox); };

  const failed = box.state === "offline" || box.state === "problem";
  const due = box.level?.due;
  return (
    <Layout title={t("homeTitle")} back={null} voice="home" hero={<BoxStatus box={box} />}>
      {failed && <Button variant="main" onClick={retry}><RotateCw aria-hidden="true" />{t("homeRetry")}</Button>}
      {box.state === "noBox"
        ? <Button asChild variant="main"><Link to="/scan"><QrCode aria-hidden="true" />{t("homeScan")}</Link></Button>
        : (
          <Button asChild variant={due || failed ? "pearl" : "main"}>
            <Link to="/my-box"><Package aria-hidden="true" />{t("myBox")}</Link>
          </Button>
        )}
      <Button asChild variant={due ? "main" : "pearl"}>
        <Link to="/shops"><Store aria-hidden="true" />{t("returnBox")}</Link>
      </Button>
      <Button asChild variant="help">
        <Link to="/help"><TriangleAlert aria-hidden="true" />{t("pricked")}</Link>
      </Button>
      <section className="silk on-silk mt-4 rounded-[28px] p-5">
        <div className="folds" aria-hidden="true" />
        <div className="relative">
          <h2>{t("homeAskTitle")}</h2>
          <p className="mt-1 mb-4">{t("homeAskHint")}</p>
          <Button asChild><Link to="/ask"><MessageCircle aria-hidden="true" />{t("askQuestion")}</Link></Button>
        </div>
      </section>
    </Layout>
  );
}
