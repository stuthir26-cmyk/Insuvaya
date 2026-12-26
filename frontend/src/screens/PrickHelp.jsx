// Fixed help, one step at a time. No server and no AI, so no chatbot can change it.
// The steps show a placeholder until a doctor approves the wording. Then put the
// approved text in STEPS, using keys from text/siri.js.
import { ArrowRight, Hospital, Phone, Undo2, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/help";

const STEPS = ["doctorText", "doctorText", "doctorText"];

export default function PrickHelp() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const familyPhone = localStorage.getItem("insuvaya.familyPhone");
  return (
    <Layout title={t("prickTitle")} voice="prick" hero={<p>{t("faint")}</p>}>
      <Button asChild variant="help"><a href="tel:108"><Phone aria-hidden="true" />{t("call108")}</a></Button>
      <Button asChild>
        <a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=hospital+near+me">
          <Hospital aria-hidden="true" />{t("hospital")}
        </a>
      </Button>
      {familyPhone && (
        <Button asChild><a href={`tel:${familyPhone}`}><Users aria-hidden="true" />{t("callFamily")}</a></Button>
      )}
      <section className="pearl rounded-[28px] p-5">
        <div key={step} className="shown" aria-live="polite">
          <h2>{t("helpStep", { step: step + 1, total: STEPS.length })}</h2>
          <p className="mt-2 mb-4 text-button">{t(STEPS[step])}</p>
        </div>
        <div className="grid gap-3">
          {step < STEPS.length - 1 && (
            <Button variant="main" onClick={() => setStep(step + 1)}><ArrowRight aria-hidden="true" />{t("helpNext")}</Button>
          )}
          {step > 0 && (
            <Button onClick={() => setStep(step - 1)}><Undo2 aria-hidden="true" />{t("helpPrevious")}</Button>
          )}
        </div>
      </section>
    </Layout>
  );
}
