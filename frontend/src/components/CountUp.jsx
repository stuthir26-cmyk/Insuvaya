// Counts from 0 up to a number. Screen readers hear only the final number.
import { useEffect, useState } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CountUp({ to }) {
  const [part, setPart] = useState(() => (still() ? 1 : 0));

  useEffect(() => {
    if (still()) return;
    let frame;
    let start;
    const step = (now) => {
      start ??= now;
      const time = Math.min(1, (now - start) / 1400);
      setPart(1 - (1 - time) ** 3);
      if (time < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return (
    <>
      <span aria-hidden="true">{Math.round(to * part)}</span>
      <span className="sr-only">{to}</span>
    </>
  );
}
