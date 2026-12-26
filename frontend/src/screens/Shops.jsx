// The return shops. The person's location never leaves the phone.
import { useEffect, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/shops";

// Straight-line distance in km between two points on Earth.
function distance(a, b) {
  const rad = (degrees) => (degrees * Math.PI) / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export default function Shops() {
  const { t, lang } = useLanguage();
  const [shops, setShops] = useState([]);
  const [note, setNote] = useState("");

  useEffect(() => { api("/shops").then(setShops).catch(() => setNote("tryAgain")); }, []);

  function nearestFirst() {
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const me = { lat: coords.latitude, lng: coords.longitude };
      setShops(shops.map((shop) => ({ ...shop, km: distance(me, shop) }))
        .sort((a, b) => a.km - b.km));
      setNote("");
    }, () => setNote("noLocation"), { timeout: 15000 });
  }

  return (
    <Layout title={t("shopsTitle")} voice="shops">
      <button className="light" onClick={nearestFirst}>{t("nearestFirst")}</button>
      {note && <p role="alert">{t(note)}</p>}
      {shops.map((shop) => (
        <section className="card" key={shop.id}>
          <strong>{shop.name[lang]}</strong>
          <p>{shop.address}{shop.km !== undefined && ` · ${shop.km.toFixed(1)} km`}</p>
          <a className="button" href={`tel:${shop.phone}`}>{t("call")}</a>
          <a className="button light" target="_blank" rel="noreferrer"
             href={`https://www.google.com/maps/dir/?api=1&destination=${shop.lat},${shop.lng}`}>{t("directions")}</a>
        </section>
      ))}
    </Layout>
  );
}
