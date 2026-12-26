// Floats its content up when the person scrolls to it.
import { useEffect, useRef, useState } from "react";

export default function Reveal({ as: Tag = "div", className = "", children }) {
  const spot = useRef(null);
  const [shown, setShown] = useState(!("IntersectionObserver" in window));

  useEffect(() => {
    if (shown) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShown(true);
    }, { rootMargin: "0px 0px -4% 0px" });
    watcher.observe(spot.current);
    return () => watcher.disconnect();
  }, [shown]);

  return <Tag ref={spot} className={`${className} ${shown ? "shown" : "waiting"}`}>{children}</Tag>;
}
