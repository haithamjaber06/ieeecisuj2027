import { useEffect, useEffectEvent } from "react";

// Watches an element and calls onChange(entry) when it enters or leaves the screen.
// - threshold: also call when this much of it is visible (0.5 = half)
// - rootMargin: extra space around the screen ("100px" = a little before it appears)
export function useOnScreen(ref, onChange, { threshold = 0, rootMargin = "0px" } = {}) {
  // Always runs the newest onChange, without starting a new observer on every render.
  const report = useEffectEvent(onChange);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!ref.current) return; // the visitor just left the page
        // If several changes arrive together, only the last one matters.
        report(entries[entries.length - 1]);
      },
      { threshold: threshold > 0 ? [0, threshold] : 0, rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);
}
