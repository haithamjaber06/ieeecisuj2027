"use client";

import { useEffect, useRef } from "react";
import { useOnScreen } from "@/hooks/useOnScreen";
import styles from "./CountUp.module.css";

const DURATION = 1800; // milliseconds

// Splits "200+" into the number 200 and the ending "+". Text like "AI" doesn't count, so it returns null.
function parse(value) {
  const match = /^(\d+)(\D*)$/.exec(value);
  if (!match) return null;
  const isYear = /^20\d\d$/.test(value);
  return { from: isYear ? 2000 : 0, to: Number(match[1]), suffix: match[2] };
}

// A number that counts up each time it scrolls into view.
// The text changes through a ref, not React state, so React doesn't re-render on every frame.
export default function CountUp({ value }) {
  const text = String(value);
  const box = useRef(null);
  const number = useRef(null);
  const frame = useRef(0);
  const counting = useRef(false); // true from the start of a count until the number leaves the screen

  const canCount = () =>
    parse(text) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const show = (progress) => {
    if (!number.current) return; // the visitor just left the page
    const { from, to, suffix } = parse(text);
    const next = Math.round(from + (to - from) * progress) + suffix;
    if (number.current.textContent !== next) number.current.textContent = next;
  };

  const start = () => {
    let startTime;
    const step = (now) => {
      startTime ??= now;
      const time = Math.min((now - startTime) / DURATION, 1);
      show(1 - (1 - time) ** 2); // fast at first, slower at the end
      if (time < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useOnScreen(
    box,
    (entry) => {
      if (!canCount()) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        if (counting.current) return;
        counting.current = true;
        start();
      } else if (!entry.isIntersecting) {
        // Fully off screen: go back to the start, ready for next time.
        counting.current = false;
        cancelAnimationFrame(frame.current);
        show(0);
      }
    },
    { threshold: 0.5 },
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <span ref={box} className={styles.box}>
      <span className="sr-only">{text}</span>
      {/* Invisible final number: it holds the width, so nothing moves while counting */}
      <span className={styles.holder} aria-hidden="true">
        {text}
      </span>
      <span ref={number} className={styles.number} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
