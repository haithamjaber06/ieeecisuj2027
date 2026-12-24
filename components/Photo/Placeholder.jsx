"use client";

import { useEffect, useRef } from "react";
import { useOnScreen } from "@/hooks/useOnScreen";
import { drawPlaceholder } from "./halftone";
import styles from "./Photo.module.css";

// The dotted drawing shown when a photo is missing. It's drawn once, just before it scrolls into view.
export default function Placeholder({ kind, seed, filled }) {
  const ref = useRef(null);
  const visible = useRef(false);

  useOnScreen(
    ref,
    (entry) => {
      visible.current = entry.isIntersecting;
      if (visible.current) drawPlaceholder(ref.current, { kind, seed, filled });
    },
    { rootMargin: "200px" },
  );

  // Draw again when the box changes size, for example when a phone is turned.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (visible.current) drawPlaceholder(ref.current, { kind, seed, filled });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [kind, seed, filled]);

  return (
    <canvas
      ref={ref}
      className={`${styles.placeholder} ${filled ? styles.filled : ""}`}
      aria-hidden="true"
    />
  );
}
