import { useEffect, useRef } from "react";
import { useOnScreen } from "./useOnScreen";

// Calls onStep every few seconds while the element is on screen.
// It waits while the mouse or keyboard focus is on the element, and never runs with reduced motion.
// - delay: milliseconds between steps
// - enabled: set to false to stop for good, for example after the visitor's first tap
// onStep should use setState((old) => new), because it can run long after it was created.
export function useAutoStep(ref, onStep, { delay, enabled }) {
  const timer = useRef(null);

  useOnScreen(
    ref,
    (entry) => {
      clearInterval(timer.current);
      const visible = entry.intersectionRatio >= 0.3;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!visible || !enabled || reduced) return;

      timer.current = setInterval(() => {
        if (document.hidden || ref.current.matches(":hover, :focus-within")) return;
        onStep();
      }, delay);
    },
    { threshold: 0.3 },
  );

  useEffect(() => {
    if (!enabled) clearInterval(timer.current);
  }, [enabled]);

  useEffect(() => () => clearInterval(timer.current), []);
}
