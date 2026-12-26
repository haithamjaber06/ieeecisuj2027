import { useEffect, useState } from "react";

// Watches the children of an element while the page scrolls.
// Returns the number of the child that crosses a line just below the middle of the screen.
export function useActiveStep(ref) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = [...ref.current.children];
    // The margins shrink the watched area to a line, 55% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.findLast((entry) => entry.isIntersecting);
        if (current) setActive(steps.indexOf(current.target));
      },
      { rootMargin: "-55% 0px -45% 0px" },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, [ref]);

  return active;
}
