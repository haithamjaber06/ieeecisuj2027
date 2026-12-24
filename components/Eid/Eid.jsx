"use client";

import { useEffect, useRef } from "react";
import styles from "./Eid.module.css";

// Change these to make the robot faster or slower.
const TOP_SPEED = 1500; // pixels per second
const CATCH_UP = 14; // higher = follows the cursor more tightly

// EID: a small robot that runs after the cursor. Only for people using a mouse.
// It moves through a ref, not React state, so React doesn't re-render on every frame.
export default function Eid() {
  const ref = useRef(null);

  useEffect(() => {
    const eid = ref.current;
    const hasMouse = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasMouse || reduceMotion) return;

    let mouseX = 0;
    let mouseY = 0;
    let x = 0;
    let y = 0;
    let seen = false;
    let frame = null;
    let lastTime = 0;
    let idleTimer = null;

    const tick = (now) => {
      // Seconds since the last frame, so the speed is the same on every screen.
      const seconds = Math.min(Math.max(now - lastTime, 0) / 1000, 0.05);
      lastTime = now;
      const dx = mouseX - (x < mouseX ? 34 : -8) - x;
      const dy = mouseY + 6 - y;
      const distance = Math.hypot(dx, dy);
      const step = Math.min(distance * Math.min(CATCH_UP * seconds, 1), TOP_SPEED * seconds);
      if (distance > 1.5) {
        x += (dx / distance) * step;
        y += (dy / distance) * step;
      }
      eid.style.transform = `translate(${x}px, ${y}px)`;

      const moving = distance > 6;
      eid.classList.toggle(styles.run, moving);
      if (Math.abs(dx) > 4) eid.classList.toggle(styles.left, dx < 0);

      if (moving) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = null;
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => eid.classList.add(styles.idle), 600);
      }
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!seen) {
        seen = true;
        x = mouseX - 40;
        y = mouseY;
      }
      eid.classList.add(styles.show);
      eid.classList.remove(styles.idle);
      clearTimeout(idleTimer);
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => eid.classList.remove(styles.show);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div ref={ref} className={styles.eid} aria-hidden="true">
      <svg viewBox="0 0 40 50">
        <g className={styles.flip}>
          <g className={styles.bot}>
            <line x1="20" y1="2.5" x2="20" y2="8" stroke="#93A3B8" strokeWidth="1.4" />
            <circle cx="20" cy="2.5" r="2.2" fill="var(--sky)" />
            <rect x="5" y="8" width="30" height="19" rx="8" fill="#EAF1FA" stroke="var(--deep)" strokeWidth="1" />
            <rect x="9" y="12" width="22" height="11" rx="5.5" fill="#0A0E1A" />
            <ellipse className={styles.eye} cx="16" cy="17.5" rx="2.3" ry="3" fill="var(--sky)" />
            <ellipse className={styles.eye} cx="24.5" cy="17.5" rx="2.3" ry="3" fill="var(--sky)" />
            <rect className={styles.armLeft} x="5.5" y="29" width="5" height="9" rx="2.5" fill="#B9C7D9" />
            <rect className={styles.armRight} x="29.5" y="29" width="5" height="9" rx="2.5" fill="#B9C7D9" />
            <rect x="11" y="28" width="18" height="12" rx="4.5" fill="#DDE6F2" stroke="var(--deep)" strokeWidth=".8" />
            <circle cx="20" cy="33.5" r="1.7" fill="var(--sky)" />
          </g>
          <rect className={styles.legLeft} x="13" y="39" width="5" height="9" rx="2.5" fill="#93A3B8" />
          <rect className={styles.legRight} x="22" y="39" width="5" height="9" rx="2.5" fill="#93A3B8" />
        </g>
      </svg>
      <span>EID</span>
    </div>
  );
}
