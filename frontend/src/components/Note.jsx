// A short message with an icon, so it never depends on colour alone.
import { CircleAlert, CircleCheck } from "lucide-react";

export default function Note({ good = false, children }) {
  const Icon = good ? CircleCheck : CircleAlert;
  return (
    <p role={good ? "status" : "alert"}
       className={`shown flex gap-3 rounded-2xl border-2 px-4 py-3 text-ink ${good ? "border-blue bg-white" : "border-gold bg-amber"}`}>
      <Icon aria-hidden="true" className="mt-[0.1em] size-[1.3em] shrink-0" />
      <span>{children}</span>
    </p>
  );
}
