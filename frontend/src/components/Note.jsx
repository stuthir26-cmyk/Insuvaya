// A short message with an icon, so it never depends on colour alone.
import { CircleAlert, CircleCheck } from "lucide-react";

export default function Note({ good = false, children }) {
  const Icon = good ? CircleCheck : CircleAlert;
  return (
    <p role={good ? "status" : "alert"}
       className="shown flex gap-3 rounded-[20px] border-2 border-tide bg-white p-4 text-ink">
      <Icon aria-hidden="true" className="mt-[0.1em] size-[1.3em] shrink-0 text-tide" />
      <span>{children}</span>
    </p>
  );
}
