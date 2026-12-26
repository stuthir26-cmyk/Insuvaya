// The golden box beside the words that say how full it is.
import { CircleAlert } from "lucide-react";
import { useLanguage } from "../language.jsx";
import CountUp from "./CountUp.jsx";
import NeedleBox from "./NeedleBox.jsx";

const MESSAGES = {
  loading: "homeLoading", noBox: "homeNoBox", returned: "thankYou",
  offline: "homeOffline", problem: "homeProblem",
};

export default function BoxStatus({ box: { state, level } }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-5">
      <NeedleBox key={state} className="w-[38%] max-w-[170px] shrink-0" sticker={state === "noBox"}
                 tick={state === "returned"} fill={level && level.used / level.capacity} />
      <div className="rise min-w-0 flex-1" role="status" key={`${state}-words`}>
        {state === "linked" ? (
          <>
            <p>{t("needlesUsed")}</p>
            <p className="text-count font-bold text-gold"><CountUp to={level.used} /> / {level.capacity}</p>
            {level.due
              ? <p className="flex gap-2 font-bold"><CircleAlert aria-hidden="true" className="mt-[0.15em] size-[1.2em] shrink-0" />{t("homeDue")}</p>
              : <p>{t("homeDaysToLine", { days: level.days_left })}</p>}
          </>
        ) : <p>{t(MESSAGES[state])}</p>}
      </div>
    </div>
  );
}
