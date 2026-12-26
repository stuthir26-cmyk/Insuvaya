// The camera window, used by patients and by the pharmacy.
import { Scanner, prepareZXingModule } from "@yudiel/react-qr-scanner";
import wasm from "zxing-wasm/reader/zxing_reader.wasm?url";

// Load the QR reader from our own site, not from another company's server.
prepareZXingModule({
  overrides: { locateFile: (file, folder) => (file.endsWith(".wasm") ? wasm : folder + file) },
});

export default function CodeScanner({ onText, onProblem }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-[28px] bg-deep">
      <Scanner formats={["qr_code"]} sound={false} constraints={{ facingMode: "environment" }}
               components={{ finder: false }} onScan={(codes) => onText(codes[0].rawValue)}
               onError={(error) => onProblem(error.kind)} />
      <div className="pointer-events-none absolute inset-[14%] rounded-3xl border-4 border-gold" aria-hidden="true">
        <span className="scan-line absolute inset-x-4 top-[12%] h-1 rounded bg-gold" />
      </div>
    </div>
  );
}
