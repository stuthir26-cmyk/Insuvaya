// Shows what a WhatsApp reminder could look like, for the demo. Nothing is sent.
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";
import lines from "../voice-lines.json";

export const path = "/example-reminder";

export default function ExampleReminder() {
  const { t, lang } = useLanguage();
  return (
    <Layout title={t("messageTitle")} back="/remind-me" voice="alert" hero={<p>{t("messageDemo")}</p>}>
      <section className="pearl rounded-[20px] rounded-tl-md p-5">
        <h2>Insuvaya</h2>
        <p className="mt-1 mb-4">{lines.alert[lang]}</p>
        <Button asChild variant="main"><Link to="/alert"><ArrowRight aria-hidden="true" />{t("messageOpen")}</Link></Button>
      </section>
    </Layout>
  );
}
