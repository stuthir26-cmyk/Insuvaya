// The needle box, with cards that say how full it is and how many days are left.
import { CircleAlert } from "lucide-react";
import { useLanguage } from "../language.jsx";
import CountUp from "./CountUp.jsx";
import NeedleBox from "./NeedleBox.jsx";

const MESSAGES = {
  loading: "homeLoading", noBox: "homeNoBox", returned: "thankYou",
  offline: "homeOffline", problem: "homeProblem",
};

function Card({ label, children }) {
  return (
    <div className="pearl flex flex-col justify-between rounded-[20px] px-2 py-3 text-center">
      <dt className="leading-snug text-soft">{label}</dt>
      <dd className="text-count font-bold whitespace-nowrap">{children}</dd>
    </div>
  );
}

// bar adds the level bar with the return line, for the My box screen.
export default function BoxStatus({ box: { state, level }, bar = false }) {
  const { t } = useLanguage();
  const part = level && level.used / level.capacity;
  return (
    <div className="grid gap-3" role="status">
      <NeedleBox key={state} className="mx-auto w-[48%] max-w-[190px]" sticker={state === "noBox"}
                 tick={state === "returned"} fill={part} />
      {state !== "linked" && <p className="text-center font-bold">{t(MESSAGES[state])}</p>}
      {state === "linked" && (
        <>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(7.2rem,1fr))] gap-3">
            <Card label={t("needlesUsed")}><CountUp to={level.used} /> / {level.capacity}</Card>
            <Card label={t("homeDays")}><CountUp to={level.days_left} /></Card>
          </dl>
          {bar && (
            <div>
              <p className="mb-2 text-center font-bold">{t("boxLevel", { percent: Math.round(part * 100) })}</p>
              <div className="relative h-4 rounded-full bg-white shadow-[inset_0_0_0_2px_#6b7c97]" aria-hidden="true">
                <div className="grow h-full rounded-full bg-blue" style={{ width: `${part * 100}%` }} />
                <span className="absolute -inset-y-2 left-3/4 w-1 rounded bg-navy" />
              </div>
              <p className="mt-2 text-soft">{t("boxLine")}</p>
            </div>
          )}
          {level.due && (
            <p className="flex items-center gap-3 rounded-2xl bg-amber px-4 py-3 font-semibold shadow-[inset_0_0_0_2px_#f2bf5a]">
              <CircleAlert aria-hidden="true" className="size-[1.4em] shrink-0" />{t("homeDue")}
            </p>
          )}
        </>
      )}
    </div>
  );
}
