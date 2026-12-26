// Insuvaya's own picture: a golden needle box, filling up to its return line.
// It is only a picture. The screen must always say the same thing in words.
import { useEffect, useId, useRef } from "react";

const TOP = 66;
const BOTTOM = 214;
const ROOM = BOTTOM - TOP;
const RETURN_LINE = 0.75; // same as FULL_LEVEL in backend/app/estimate.py
const BODY = `M34 ${TOP} L46 202 Q47 220 100 220 Q153 220 154 202 L166 ${TOP} Z`;
const LID = "M22 40 V58 Q22 76 100 76 Q178 76 178 58 V40 Z";

function Sticker() {
  const corner = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="16" height="16" fill="none" stroke="#0a3540" strokeWidth="4" />
      <rect x={x + 6} y={y + 6} width="4" height="4" />
    </g>
  );
  return (
    <g fill="#0a3540">
      <rect x="64" y="104" width="72" height="72" rx="8" fill="#ffffff" />
      {corner(74, 114)}{corner(110, 114)}{corner(74, 150)}
      <path d="M110 148h8v8h-8z M122 148h6v6h-6z M116 160h6v8h-6z M124 158h4v10h-4z M97 114h6v8h-6z M97 130h6v6h-6z M74 137h8v6h-8z M90 137h12v6H90z" />
    </g>
  );
}

// fill goes from 0 (empty) to 1 (full). Leave it out when it is not known.
export default function NeedleBox({ fill, sticker = false, tick = false, className = "" }) {
  const id = useId();
  const tilt = useRef(null);
  const known = fill !== undefined;
  const part = Math.min(1, Math.max(0, fill ?? 0));
  const line = BOTTOM - ROOM * RETURN_LINE;

  // The box leans a little towards the finger or the mouse.
  useEffect(() => {
    const lean = (event) => {
      tilt.current?.style.setProperty("--tilt-y", `${(event.clientX / window.innerWidth - 0.5) * 22}deg`);
      tilt.current?.style.setProperty("--tilt-x", `${(0.5 - event.clientY / window.innerHeight) * 14}deg`);
    };
    window.addEventListener("pointermove", lean, { passive: true });
    return () => window.removeEventListener("pointermove", lean);
  }, []);

  return (
    <div ref={tilt} className={`tilt ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 250" className="block w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}g`}>
            <stop offset="0" stopColor="#8f6415" /><stop offset=".16" stopColor="#e9bd55" />
            <stop offset=".3" stopColor="#fff3c9" /><stop offset=".46" stopColor="#e6b64a" />
            <stop offset=".72" stopColor="#c48d28" /><stop offset=".86" stopColor="#f4d584" />
            <stop offset="1" stopColor="#8a5f12" />
          </linearGradient>
          <linearGradient id={`${id}w`}>
            <stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".25" stopColor="#fff" stopOpacity=".12" />
            <stop offset=".8" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity=".42" />
          </linearGradient>
          <clipPath id={`${id}b`}><path d={BODY} /></clipPath>
          <clipPath id={`${id}l`}><path d={`${LID} M22 40a78 18 0 0 1 156 0a78 18 0 0 1 -156 0Z`} /></clipPath>
        </defs>

        <ellipse className="bob-shadow" cx="100" cy="240" rx="58" ry="8" fill="#021a20" opacity=".45" />
        <g className="bob">
          <path d={BODY} fill={`url(#${id}w)`} />
          <g clipPath={`url(#${id}b)`}>
            {part > 0 && (
              <g className="liquid" style={{ "--rise": `${ROOM * part + 6}px` }}>
                <rect x="20" y="220" width="160" height="170" fill={`url(#${id}g)`} />
                <path className="ripple" fill={`url(#${id}g)`}
                      d="M20 222 V218 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V222 Z" />
              </g>
            )}
            <path d="M52 70 L62 214 H72 L64 70 Z" fill="#fff" opacity=".35" />
          </g>
          <path d={BODY} fill="none" stroke="#eaf4f6" strokeWidth="3" strokeLinejoin="round" />
          {known && (
            <path d={`M20 ${line}H180`} stroke="#fff" strokeWidth="4" strokeDasharray="11 7" strokeLinecap="round" />
          )}
          {sticker && <Sticker />}
          {tick && <path d="M68 142l22 22 44-48" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />}

          <path d={LID} fill={`url(#${id}g)`} />
          <ellipse cx="100" cy="40" rx="78" ry="18" fill={`url(#${id}g)`} />
          <ellipse cx="100" cy="39" rx="70" ry="14" fill="#f6da90" />
          <ellipse cx="100" cy="38" rx="28" ry="6" fill="#0a3540" />
          <g clipPath={`url(#${id}l)`}>
            <path className="lid-shine" d="M0 10 H26 L6 86 H-20 Z" fill="#fff" opacity=".7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
