// The map of return shops. The numbers match the list below it.
// Map pictures come from OpenStreetMap, which is free and needs no key. It can
// see which area is shown, but we never send it the person's exact location.
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { useLanguage } from "../language.jsx";

const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const CREDIT = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// onChoose gets the id of the shop whose number was pressed.
export default function ShopMap({ shops, me, chosen, onChoose, onProblem }) {
  const { t, lang } = useLanguage();
  const spot = useRef(null);
  const map = useRef(null);
  const choose = useRef(onChoose);
  const problem = useRef(onProblem);
  useEffect(() => { choose.current = onChoose; problem.current = onProblem; });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // One finger scrolls the page, so nobody gets stuck on the map.
    map.current = L.map(spot.current, {
      dragging: !L.Browser.mobile, scrollWheelZoom: false, zoomControl: false,
      zoomAnimation: !still, fadeAnimation: !still, markerZoomAnimation: !still,
    });
    L.control.zoom({ position: "bottomleft" }).addTo(map.current);
    map.current.attributionControl.setPrefix(false);
    let loaded = false;
    L.tileLayer(TILES, { maxZoom: 19, attribution: CREDIT })
      .on("tileload", () => { loaded = true; })
      .on("tileerror", () => { if (!loaded) problem.current(); })
      .addTo(map.current);
    return () => map.current.remove();
  }, []);

  // Show everything: with a location, the person and the nearest shop.
  useEffect(() => {
    const places = me ? [me, shops[0]] : shops;
    map.current.fitBounds(places.map(({ lat, lng }) => [lat, lng]), { padding: [50, 60], maxZoom: 15 });
  }, [shops, me]);

  useEffect(() => {
    const pins = L.layerGroup().addTo(map.current);
    shops.forEach((shop, i) => {
      const name = `${i + 1}. ${shop.name[lang]}`;
      L.marker([shop.lat, shop.lng], {
        title: name, alt: name, zIndexOffset: shop.id === chosen ? 500 : 0,
        icon: L.divIcon({
          className: "", iconSize: [48, 48], iconAnchor: [24, 58],
          html: `<div class="pin ${shop.id === chosen ? "chosen" : ""}"><span>${i + 1}</span></div>`,
        }),
      }).on("click", () => choose.current(shop.id)).addTo(pins);
    });
    if (me) {
      L.marker([me.lat, me.lng], {
        title: t("mapYou"), alt: t("mapYou"), interactive: false, keyboard: false,
        icon: L.divIcon({ className: "", iconSize: [26, 26], html: '<div class="me-dot"></div>' }),
      }).bindTooltip(t("mapYou"), { permanent: true, direction: "top", offset: [0, -16] }).addTo(pins);
    }
    return () => pins.remove();
  }, [shops, me, chosen, lang, t]);

  return (
    <div className="pearl isolate rounded-[24px] p-2">
      <div ref={spot} role="region" aria-label={t("mapTitle")} className="h-72 rounded-[18px]" />
    </div>
  );
}
