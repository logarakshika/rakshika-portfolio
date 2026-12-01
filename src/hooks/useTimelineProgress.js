import { useEffect, useRef } from "react";

export default function useTimelineProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const span = Math.max(1, rect.height - window.innerHeight * 0.35);
        const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / span));
        node.style.setProperty("--timeline-progress", String(progress));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return ref;
}
