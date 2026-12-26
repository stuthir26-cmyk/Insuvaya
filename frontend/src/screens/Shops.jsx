// The return shops. The person's location never leaves the phone.
import { LocateFixed, Navigation, Phone, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLanguage } from "../language.jsx";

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

  const list = me && shops
    ? shops.map((shop) => ({ ...shop, km: distance(me, shop) })).sort((a, b) => a.km - b.km)
    : shops;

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
      {list?.map((shop) => (
        <Reveal as="section" className="pearl rounded-[28px] p-5" key={shop.id}>
          <h2>{shop.name[lang]}</h2>
          {isDemo(shop) && <p className="font-bold text-tide">{t("demoShop")}</p>}
          <p>{shop.address}</p>
          {shop.km !== undefined && <p className="font-bold">{t("shopsKm", { km: shop.km.toFixed(1) })}</p>}
          <div className="mt-4 grid gap-3">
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
