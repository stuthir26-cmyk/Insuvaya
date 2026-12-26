// The camera window, used by patients and by the pharmacy.
import { Scanner, prepareZXingModule } from "@yudiel/react-qr-scanner";
import wasm from "zxing-wasm/reader/zxing_reader.wasm?url";
import ScanFrame from "./ScanFrame.jsx";

// Load the QR reader from our own site, not from another company's server.
prepareZXingModule({
  overrides: { locateFile: (file, folder) => (file.endsWith(".wasm") ? wasm : folder + file) },
});

export default function CodeScanner({ onText, onProblem }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-[28px] bg-navy">
      <Scanner formats={["qr_code"]} sound={false} constraints={{ facingMode: "environment" }}
               components={{ finder: false }} onScan={(codes) => onText(codes[0].rawValue)}
               onError={(error) => onProblem(error.kind)} />
      <ScanFrame />
    </div>
  );
}
