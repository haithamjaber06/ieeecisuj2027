"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const LINES = ["IEEE", "Computational", "Intelligence", "Society"];
const SYMBOLS = "01<>/\\#%&*=+λΣΔ∂∇{}[]ABCDEFGHJKLMNPQRSTVWXYZ";
const STEP = 38; // milliseconds between changes

const randomSymbols = (count) =>
  Array.from({ length: count }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]).join("");

// The chapter's name. Random symbols turn into letters when the page opens, and again on mouse hover.
// The text changes through refs, not React state, so React doesn't re-render on every step.
export default function Headline() {
  const lines = useRef([]);
  const timer = useRef(0);

  const decode = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let step = 0;
    timer.current = setInterval(() => {
      step++;
      let finished = true;
      LINES.forEach((text, i) => {
        if (!lines.current[i]) return; // the visitor just left the page
        // Each line starts 6 steps after the one above it.
        const ready = Math.min(text.length, Math.max(0, Math.ceil((step - i * 6 - 4) / 1.6)));
        if (ready < text.length) finished = false;
        const [letters, symbols] = lines.current[i].children;
        letters.textContent = text.slice(0, ready);
        symbols.textContent = randomSymbols(text.length - ready);
      });
      if (finished) clearInterval(timer.current);
    }, STEP);
  };

  useEffect(() => {
    decode();
    return () => clearInterval(timer.current);
  }, []);

  return (
    <h1 className={styles.headline} onPointerEnter={(event) => event.pointerType === "mouse" && decode()}>
      <span className="sr-only">IEEE Computational Intelligence Society, University of Jordan</span>
      {LINES.map((text, i) => (
        <span
          key={text}
          className={styles.line}
          aria-hidden="true"
          ref={(element) => {
            lines.current[i] = element;
          }}
        >
          <span>{text}</span>
          <span className={styles.symbols} />
        </span>
      ))}
    </h1>
  );
}
