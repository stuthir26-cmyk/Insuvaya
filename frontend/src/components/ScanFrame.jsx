// The four white corners and the moving line, drawn over a camera picture.
const CORNERS = [
  "top-0 left-0 border-t-[6px] border-l-[6px] rounded-tl-2xl",
  "top-0 right-0 border-t-[6px] border-r-[6px] rounded-tr-2xl",
  "bottom-0 left-0 border-b-[6px] border-l-[6px] rounded-bl-2xl",
  "right-0 bottom-0 border-r-[6px] border-b-[6px] rounded-br-2xl",
];

export default function ScanFrame() {
  return (
    <div className="pointer-events-none absolute inset-[8%]" aria-hidden="true">
      {CORNERS.map((corner) => <span key={corner} className={`absolute size-[18%] border-white ${corner}`} />)}
      <span className="scan-line absolute inset-x-[6%] top-[12%] h-1 rounded-full bg-gold shadow-[0_0_12px_#f2bf5a]" />
    </div>
  );
}
