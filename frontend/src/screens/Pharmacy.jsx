// The pharmacist's screen: sign in, scan a box, give the discount, hand over.
import { Camera, CameraOff, Check, LogIn, TicketCheck, Truck } from "lucide-react";
import { Suspense, lazy, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "../api.js";
import { boxCode } from "../boxCode.js";
import Discount from "../components/Discount.jsx";
import Layout from "../components/Layout.jsx";
import Note from "../components/Note.jsx";
import { useLanguage } from "../language.jsx";

const CodeScanner = lazy(() => import("../components/CodeScanner.jsx"));

export const path = "/pharmacy";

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
      const reply = await call(`/pharmacy/boxes/${encodeURIComponent(boxCode(box) ?? box.trim())}/receive`, "POST");
      setDiscount(reply.discount);
      setBox("");
    }, { 404: "boxUnknown", 409: "boxNotReady" });
  };
  const redeem = (event) => {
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

  function scanned(text) {
    const code = boxCode(text);
    setScanning(false);
    setNote(code ? "" : "boxUnknown");
    if (code) setBox(code);
  }

  const good = note === "voucherOk" || note === "handedOver";
  const message = note && <Note key={note} good={good}>{t(note)}</Note>;

  if (!signedIn) {
    return (
      <Layout title={t("pharmacyTitle")} back={null} nav={false} voice="pharmacy" hero={<p>{t("pharmacyHint")}</p>}>
        {message}
        <form className="pearl grid gap-3 rounded-[20px] p-4" onSubmit={signIn}>
          <label htmlFor="shop">{t("shopId")}</label>
          <input id="shop" className="field" required value={shop.id}
                 onChange={(e) => setShop({ ...shop, id: e.target.value.trim().toUpperCase() })} />
          <label htmlFor="pin">{t("pin")}</label>
          <input id="pin" className="field" type="password" inputMode="numeric" required value={shop.pin}
                 onChange={(e) => setShop({ ...shop, pin: e.target.value })} />
          <Button variant="main"><LogIn aria-hidden="true" />{t("signIn")}</Button>
        </form>
      </Layout>
    );
  }

  return (
    <Layout key="counter" title={t("pharmacyTitle")} back={null} nav={false} voice="pharmacy"
            hero={scanning && (
              <Suspense fallback={<p>{t("thinking")}</p>}>
                <CodeScanner onText={scanned} onProblem={() => { setScanning(false); setNote("noCamera"); }} />
              </Suspense>
            )}>
      {message}
      {discount && <Discount code={discount} label={t("giveDiscount")} />}
      <Button variant={box ? "pearl" : "main"} onClick={() => setScanning(!scanning)}>
        {scanning ? <CameraOff aria-hidden="true" /> : <Camera aria-hidden="true" />}{t(scanning ? "stopScan" : "scanBox")}
      </Button>
      <form className="grid gap-3" onSubmit={receive}>
        <label htmlFor="box">{t("boxCode")}</label>
        <input id="box" className="field" required value={box} onChange={(e) => setBox(e.target.value)} />
        <Button variant={box ? "main" : "pearl"}><Check aria-hidden="true" />{t("markReceived")}</Button>
      </form>

      <form className="pearl mt-4 grid gap-3 rounded-[20px] p-4" onSubmit={redeem}>
        <label htmlFor="voucher">{t("voucherCode")}</label>
        <input id="voucher" className="field" required value={voucher} onChange={(e) => setVoucher(e.target.value)} />
        <Button><TicketCheck aria-hidden="true" />{t("useVoucher")}</Button>
      </form>

      <section className="mt-4 grid gap-3">
        <h2>{t("boxesHere")}: {waiting.length}</h2>
        <ul>{waiting.map((code) => <li key={code} className="border-b-2 border-line/40 py-3 tracking-wider">{code}</li>)}</ul>
        {waiting.length > 0 && <Button onClick={handOver}><Truck aria-hidden="true" />{t("handOver")}</Button>}
      </section>
    </Layout>
  );
}
