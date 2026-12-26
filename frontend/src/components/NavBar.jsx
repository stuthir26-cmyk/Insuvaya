// The bar at the bottom with the five main places. Every icon has a word.
import { CircleHelp, House, Package, Store, TriangleAlert } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../language.jsx";

// The first address is where the button goes. The others light it up too.
const PLACES = [
  ["navHome", House, "/"],
  ["navBox", Package, "/my-box", "/scan", "/alert", "/remind-me", "/example-reminder", "/trail"],
  ["navShops", Store, "/shops"],
  ["navAsk", CircleHelp, "/ask"],
  ["navHelp", TriangleAlert, "/help"],
];

export default function NavBar() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return (
    <nav aria-label={t("navLabel")}
         className="z-10 rounded-t-[20px] border-t border-[#b9c8de] bg-white px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] shadow-[0_-6px_18px_#2a4a7a24] [@media(min-height:560px)]:sticky [@media(min-height:560px)]:bottom-0">
      <ul className="grid grid-cols-5">
        {PLACES.map(([name, Icon, ...paths]) => {
          const here = paths.includes(pathname);
          const help = name === "navHelp";
          return (
            <li key={name}>
              <Link to={paths[0]} aria-current={here ? "page" : undefined}
                    className={`flex min-h-14 flex-col items-center gap-0.5 text-center text-[min(0.89rem,18px)] leading-tight ${help ? "text-red" : ""} ${here ? "font-bold" : "font-medium"}`}>
                <span className={`grid h-8 w-14 place-items-center rounded-full transition-colors ${here ? (help ? "bg-red text-white" : "bg-navy text-white") : ""}`}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                {t(name)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
