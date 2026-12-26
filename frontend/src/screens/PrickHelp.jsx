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
    <Layout title={t("prickTitle")} voice="prick">
      <section className="rounded-[20px] bg-blush p-5 shadow-[inset_0_0_0_2px_#a81c16]">
        <h2 className="text-red">{t("helpCallWhen")}</h2>
        <p className="mt-1 mb-4">{t("faint")}</p>
        <Button asChild variant="call"><a href="tel:108"><Phone aria-hidden="true" />{t("call108")}</a></Button>
      </section>
      <Button asChild>
        <a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=hospital+near+me">
          <Hospital aria-hidden="true" />{t("hospital")}
        </a>
      </Button>
      {familyPhone && (
        <Button asChild><a href={`tel:${familyPhone}`}><Users aria-hidden="true" />{t("callFamily")}</a></Button>
      )}
      <section className="pearl rounded-[20px] p-4">
        <h2>{t("helpSteps")}</h2>
        <div key={step} className="shown my-4 flex items-start gap-4" aria-live="polite">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-blue font-bold text-white">{step + 1}</span>
          <div>
            <p className="text-soft">{t("helpStep", { step: step + 1, total: STEPS.length })}</p>
            <p className="font-bold">{t(STEPS[step])}</p>
          </div>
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
