"use client";

import { useRef } from "react";
import { useOnScreen } from "@/hooks/useOnScreen";
import styles from "./Section.module.css";

// A <section> that pauses the CSS animations inside it while it's off screen, to save battery.
export default function Section({ className = "", children, ...rest }) {
  const ref = useRef(null);

  useOnScreen(
    ref,
    (entry) => ref.current.toggleAttribute("data-offscreen", !entry.isIntersecting),
    { rootMargin: "100px" },
  );

  return (
    <section ref={ref} className={`${styles.section} ${className}`} {...rest}>
      {children}
    </section>
  );
}
