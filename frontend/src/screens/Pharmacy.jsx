// The pharmacist's screen: sign in, scan a box, give the discount, hand over.
import QrScanner from "qr-scanner";
import { useEffect, useRef, useState } from "react";
import { api } from "../api.js";
import Layout from "../components/Layout.jsx";
import { useLanguage } from "../language.jsx";

export const path = "/pharmacy";

// The QR holds a link such as https://site/b/ABCD2345. We need the last part.
const boxCode = (text) => text.trim().split("/").pop().toUpperCase();

// Look at the whole camera picture, made smaller so that it stays fast.
const wholePicture = ({ videoWidth: width, videoHeight: height }) => ({
  x: 0, y: 0, width, height,
  downScaledWidth: 800, downScaledHeight: Math.round((800 * height) / width),
});

function Scanner({ onCode, onProblem }) {
  const video = useRef(null);
  useEffect(() => {
    const scanner = new QrScanner(video.current, (result) => {
      scanner.stop();
      onCode(boxCode(result.data));
    }, { calculateScanRegion: wholePicture });
    scanner.start().catch(onProblem);
    return () => scanner.destroy();
  }, []);
  return <video ref={video} playsInline muted />;
}

export default function Pharmacy() {
  const { t } = useLanguage();
  const [shop, setShop] = useState({ id: "", pin: "" });
  const [signedIn, setSignedIn] = useState(false);
  const [waiting, setWaiting] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [box, setBox] = useState("");
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState("");
  const [note, setNote] = useState("");

  const call = (url, method) => api(url, {
    method, headers: { "X-Shop-Id": shop.id, "X-Shop-Pin": shop.pin },
  });

  // Runs one job, then refreshes the list of boxes in the shop.
  async function run(job, problems = {}) {
    setNote("");
    try {
      await job();
      setWaiting(await call("/pharmacy/boxes"));
    } catch (error) {
      setNote({ 401: "wrongPin", 429: "pinLocked", ...problems }[error.status] || "tryAgain");
    }
  }

  const signIn = (event) => {
    event.preventDefault();
    run(async () => { await call("/pharmacy/boxes"); setSignedIn(true); });
  };
  const receive = (event) => {
    event.preventDefault();
    setDiscount("");
    run(async () => {
      const reply = await call(`/pharmacy/boxes/${encodeURIComponent(boxCode(box))}/receive`, "POST");
      setDiscount(reply.discount);
      setBox("");
    }, { 404: "boxUnknown", 409: "boxNotReady" });
  };
  const useVoucher = (event) => {
    event.preventDefault();
    run(async () => {
      await call(`/pharmacy/discounts/${encodeURIComponent(voucher.trim())}/use`, "POST");
      setVoucher("");
      setNote("voucherOk");
    }, { 404: "voucherBad" });
  };
  const handOver = () => run(async () => {
    await call("/pharmacy/collected", "POST");
    setNote("handedOver");
  });

  if (!signedIn) {
    return (
      <Layout title={t("pharmacyTitle")} back={null}>
        <form onSubmit={signIn}>
          <label htmlFor="shop">{t("shopId")}</label>
          <input id="shop" required value={shop.id}
                 onChange={(e) => setShop({ ...shop, id: e.target.value.trim().toUpperCase() })} />
          <label htmlFor="pin">{t("pin")}</label>
          <input id="pin" type="password" inputMode="numeric" required value={shop.pin}
                 onChange={(e) => setShop({ ...shop, pin: e.target.value })} />
          <button>{t("signIn")}</button>
        </form>
        {note && <p role="alert">{t(note)}</p>}
      </Layout>
    );
  }

  return (
    <Layout title={t("pharmacyTitle")} back={null}>
      {note && <p role="alert" className="card">{t(note)}</p>}
      {discount && (
        <p className="card">{t("giveDiscount")}<br /><strong className="code">{discount}</strong></p>
      )}

      {scanning && (
        <Scanner onCode={(code) => { setBox(code); setScanning(false); }}
                 onProblem={() => { setScanning(false); setNote("noCamera"); }} />
      )}
      <button onClick={() => setScanning(!scanning)}>{t(scanning ? "stopScan" : "scanBox")}</button>
      <form onSubmit={receive}>
        <label htmlFor="box">{t("boxCode")}</label>
        <input id="box" required value={box} onChange={(e) => setBox(e.target.value)} />
        <button>{t("markReceived")}</button>
      </form>

      <form onSubmit={useVoucher}>
        <label htmlFor="voucher">{t("voucherCode")}</label>
        <input id="voucher" required value={voucher} onChange={(e) => setVoucher(e.target.value)} />
        <button className="light">{t("useVoucher")}</button>
      </form>

      <h2>{t("boxesHere")}: {waiting.length}</h2>
      <ul>{waiting.map((code) => <li key={code}>{code}</li>)}</ul>
      {waiting.length > 0 && <button className="light" onClick={handOver}>{t("handOver")}</button>}
    </Layout>
  );
}
