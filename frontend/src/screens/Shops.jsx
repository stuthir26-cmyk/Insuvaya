// The return shops, on a map and in a list. Our server never gets the location.
import { LocateFixed, Navigation, Phone, RotateCw } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLanguage } from "../language.jsx";

const ShopMap = lazy(() => import("../components/ShopMap.jsx"));

export const path = "/shops";

// Straight-line distance in km between two points on Earth.
function distance(a, b) {
  const rad = (degrees) => (degrees * Math.PI) / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

// The sample shops in shops.json are all called "Demo Pharmacy".
const isDemo = (shop) => /^demo/i.test(shop.name.en);

export default function Shops() {
  const { t, lang } = useLanguage();
  const [shops, setShops] = useState();
  const [failed, setFailed] = useState(false);
  const [me, setMe] = useState();
  const [place, setPlace] = useState(""); // finding, denied or lost

  const [chosen, setChosen] = useState();
  const [mapFailed, setMapFailed] = useState(false);

  const load = () => api("/shops").then(setShops).catch(() => setFailed(true));

  function findMe() {
    if (!navigator.geolocation) return setPlace("lost");
    setPlace("finding");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setMe({ lat: coords.latitude, lng: coords.longitude });
      setPlace("");
    }, (error) => setPlace(error.code === 1 ? "denied" : "lost"), { timeout: 15000 });
  }

  useEffect(() => {
    load();
    // If the person allowed it before, use the location without asking again.
    navigator.permissions?.query({ name: "geolocation" })
      .then((answer) => { if (answer.state === "granted") findMe(); }).catch(() => {});
  }, []);

  const list = useMemo(() => (me && shops
    ? shops.map((shop) => ({ ...shop, km: distance(me, shop) })).sort((a, b) => a.km - b.km)
    : shops), [me, shops]);

  function choose(id) {
    setChosen(id);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`shop-${id}`)?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  }

  return (
    <Layout title={t("shopsTitle")} voice="shops"
            hero={<p>{t(me ? "shopsNearest" : "shopsHint")}</p>}>
      {!me && (
        <Button variant="main" disabled={place === "finding"} onClick={findMe}>
          <LocateFixed aria-hidden="true" />{t(place === "finding" ? "thinking" : "shopsUseLocation")}
        </Button>
      )}
      {place === "denied" && <Note>{t("shopsDenied")}</Note>}
      {place === "lost" && <Note>{t("noLocation")}</Note>}
      {!shops && !failed && <p role="status">{t("thinking")}</p>}
      {failed && (
        <>
          <Note>{t("tryAgain")}</Note>
          <Button onClick={() => { setFailed(false); load(); }}><RotateCw aria-hidden="true" />{t("homeRetry")}</Button>
        </>
      )}
      {shops?.length === 0 && <p>{t("shopsNone")}</p>}
      {list?.length > 0 && !mapFailed && (
        <>
          <Suspense fallback={<p role="status">{t("thinking")}</p>}>
            <ShopMap shops={list} me={me} chosen={chosen} onChoose={choose} onProblem={() => setMapFailed(true)} />
          </Suspense>
          <p>{t("mapHint")}</p>
        </>
      )}
      {mapFailed && <Note>{t("mapFailed")}</Note>}
      {list?.map((shop, i) => (
        <Reveal as="section" key={shop.id}
                className={`pearl rounded-[20px] p-4 ${chosen === shop.id ? "outline-4 outline-gold" : ""}`}>
          <div id={`shop-${shop.id}`} className="flex gap-4">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
            <div>
              <h2>{shop.name[lang]}</h2>
              {shop.km !== undefined && <p className="font-bold text-blue">{t("shopsKm", { km: shop.km.toFixed(1) })}</p>}
              <p>{shop.address}</p>
              {isDemo(shop) && <p className="mt-1 w-fit rounded-lg bg-sky px-2 font-semibold">{t("demoShop")}</p>}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(7.2rem,1fr))] gap-2 [&>a]:gap-2 [&>a]:px-2">
            <Button asChild><a href={`tel:${shop.phone}`}><Phone aria-hidden="true" />{t("call")}</a></Button>
            <Button asChild>
              <a target="_blank" rel="noreferrer"
                 href={`https://www.google.com/maps/dir/?api=1&destination=${shop.lat},${shop.lng}`}>
                <Navigation aria-hidden="true" />{t("directions")}
              </a>
            </Button>
          </div>
        </Reveal>
      ))}
    </Layout>
  );
}
