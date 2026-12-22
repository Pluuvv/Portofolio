import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useExportPdf } from "../../context/ExportContext";

export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 2000,
}) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const { forceRender } = useExportPdf();
  const frameRef = useRef(null);
  const endValue = parseFloat(value);
  const decimalPlaces = Number.isInteger(endValue)
    ? 0
    : (String(value).split(".")[1]?.length ?? 0);

  useEffect(() => {
    // During print/PDF preparation the final figure is shown immediately,
    // even if the counter had not scrolled into view yet.
    if (!inView && !forceRender) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || forceRender) {
      setCount(endValue);
      return;
    }

    const startTime = performance.now();

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = easedProgress * endValue;
      setCount(current);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [inView, forceRender, endValue, duration]);

  const formattedValue = Number.isInteger(parseFloat(value))
    ? Math.round(count)
    : count.toFixed(decimalPlaces);

  return (
    <span ref={ref}>
      {formattedValue}
      {suffix}
    </span>
  );
}
