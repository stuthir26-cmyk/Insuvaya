// Insuvaya's own picture: a clear needle box with a blue lid, filling up to its
// return line. It is only a picture. The screen must always say it in words.
import { useEffect, useId, useRef } from "react";

const TOP = 84;
const BOTTOM = 190;
const ROOM = BOTTOM - TOP;
const RETURN_LINE = 0.75; // same as FULL_LEVEL in backend/app/estimate.py
const FRONT = "M30 80 H190 L184 180 Q183 192 171 192 H49 Q37 192 36 180 Z";
const SIDE = "M190 80 L230 56 L223 154 Q222 160 217 163 L180 190 Q184 186 184 180 Z";

// The square code that is printed on every box.
function Sticker() {
  const corner = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="16" height="16" fill="none" stroke="#141d30" strokeWidth="4" />
      <rect x={x + 6} y={y + 6} width="4" height="4" />
    </g>
  );
  return (
    <g fill="#141d30">
      <rect x="74" y="98" width="72" height="72" rx="8" fill="#ffffff" />
      {corner(84, 108)}{corner(120, 108)}{corner(84, 144)}
      <path d="M120 142h8v8h-8z M132 142h6v6h-6z M126 154h6v8h-6z M134 152h4v10h-4z M107 108h6v8h-6z M107 124h6v6h-6z M84 131h8v6h-8z M100 131h12v6h-12z" />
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
  const plain = !sticker && !tick;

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
      <svg viewBox="0 0 260 220" className="block w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb6ea" /><stop offset="1" stopColor="#3f78c4" />
          </linearGradient>
          <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".5" stopColor="#dfeaf8" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity=".85" />
          </linearGradient>
          <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9c8f2" /><stop offset=".55" stopColor="#6c9bdc" /><stop offset="1" stopColor="#4b7fca" />
          </linearGradient>
          <clipPath id={`${id}b`}><path d={FRONT} /><path d={SIDE} /></clipPath>
          <clipPath id={`${id}l`}><path d="M20 62 L64 32 H242 V50 L200 82 H20 Z" /></clipPath>
        </defs>

        <ellipse className="bob-shadow" cx="128" cy="206" rx="92" ry="9" fill="#2a4a7a" opacity=".28" />
        <g className="bob">
          <path d={FRONT} fill={`url(#${id}w)`} /><path d={SIDE} fill="#cbdcf2" />
          <g clipPath={`url(#${id}b)`}>
            {part > 0 && (
              <g className="liquid" style={{ "--rise": `${ROOM * part + 4}px` }}>
                <rect x="20" y="194" width="220" height="130" fill={`url(#${id}g)`} />
                <path className="ripple" fill="#8fb6ea" d="M0 197 V192 q20 -7 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V197 Z" />
              </g>
            )}
            <path d={SIDE} fill="#1b3a6b" opacity=".16" />
            <path d="M44 84 L50 190 H60 L55 84 Z" fill="#fff" opacity=".55" />
          </g>
          <path d={`${FRONT} ${SIDE}`} fill="none" stroke="#6d8fc0" strokeWidth="2.5" strokeLinejoin="round" />
          {known && <path d={`M26 ${line}H192`} stroke="#141d30" strokeWidth="3.5" strokeDasharray="10 7" strokeLinecap="round" />}
          {plain && (
            <g>
              <rect x="86" y="112" width="48" height="48" rx="12" fill="#fff" stroke="#6d8fc0" strokeWidth="2" />
              <path d="M110 122v28M96 136h28" stroke="#2459a6" strokeWidth="9" strokeLinecap="round" />
            </g>
          )}
          {sticker && <Sticker />}
          {tick && (
            <g>
              <circle cx="110" cy="136" r="33" fill="#2459a6" />
              <path d="M95 137l11 11 21-23" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}

          <path d="M20 62 L64 32 H242 L200 62 Z" fill={`url(#${id}t)`} />
          <path d="M20 62 H200 V76 Q200 82 194 82 H26 Q20 82 20 76 Z" fill="#4b7fca" />
          <path d="M200 62 L242 32 V48 L200 80 Z" fill="#345f9f" />
          <ellipse cx="131" cy="47" rx="30" ry="6.5" fill="#1b3358" />
          <g clipPath={`url(#${id}l)`}>
            <path className="lid-shine" d="M0 10 H26 L6 96 H-20 Z" fill="#fff" opacity=".5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
