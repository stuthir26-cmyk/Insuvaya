// The discount code on a tilted pearl card, like a pass.
import { useLanguage } from "../language.jsx";

export default function Discount({ code, used = false, label }) {
  const { t } = useLanguage();
  return (
    <div className="bob my-2">
      <div className="pearl shine -rotate-2 rounded-[24px] p-5">
        <p>{label ?? t(used ? "discountUsed" : "discountCode")}</p>
        <p className="text-title font-bold tracking-wider break-all">{code}</p>
        <p className="text-soft">{t("demoCode")}</p>
      </div>
    </div>
  );
}
