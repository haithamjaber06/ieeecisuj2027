import { useEffect, useRef } from "react";

const REST = 230; // the strap's length in px when nothing pulls it
const FULL_PULL = 90; // how far the badge must be pulled to count
const ARM = 150; // from the end of the strap to the middle of the badge
const TAP = 6; // a pointer that moved less than this many px is a tap, not a drag

const between = (min, value, max) => Math.max(min, Math.min(max, value));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Makes the badge swing, stretch and spring back, and calls onPull after a full pull, a tap or Enter.
// Everything moves through refs and CSS transforms, so React doesn't re-render while it swings.
// - zoneRef: the box the badge hangs in
// - hangRef: turns around the top of the box
// - lineRef: the strap and the badge, which move down together
// - badgeRef: the badge button, which also turns a little on its own
export function useBadgePull({ zoneRef, hangRef, lineRef, badgeRef }, onPull) {
  // Angles are in radians and lengths in px. "V" is the speed of the value before it.
  const state = useRef({
    swing: 0, swingV: 0,
    length: REST, lengthV: 0,
    tilt: 0, tiltV: 0,
    drag: null, moved: 0, frame: 0, last: 0,
  });

  const draw = () => {
    const s = state.current;
    hangRef.current.style.transform = `rotate(${-s.swing}rad)`;
    lineRef.current.style.transform = `translateY(${s.length - REST}px)`;
    badgeRef.current.style.transform = `rotate(${s.tilt}rad)`;
  };

  const stop = () => {
    const s = state.current;
    Object.assign(s, { swing: 0, swingV: 0, length: REST, lengthV: 0, tilt: 0, tiltV: 0, frame: 0 });
    for (const ref of [hangRef, lineRef, badgeRef]) ref.current.style.transform = "";
    hangRef.current.removeAttribute("data-moving"); // the slow sway in the CSS starts again
  };

  const step = (now) => {
    const s = state.current;
    // One last frame can still arrive just after the visitor left the page.
    if (!badgeRef.current) {
      s.frame = 0;
      return;
    }
    const time = Math.min(0.033, (now - s.last) / 1000);
    s.last = now;
    if (!s.drag) {
      // A pendulum on a spring. A longer strap swings more slowly.
      const pull = (14 * (REST + ARM)) / (s.length + ARM);
      s.swingV += (-pull * Math.sin(s.swing) - 2.2 * s.swingV) * time;
      s.swing += s.swingV * time;
      s.lengthV += (-(s.length - REST) * 140 - 11 * s.lengthV) * time;
      s.length += s.lengthV * time;
    }
    s.tiltV += (-s.tilt * 60 - 7 * s.tiltV - s.swingV * 6) * time;
    s.tilt = between(-0.2, s.tilt + s.tiltV * time, 0.2);
    draw();

    const still =
      !s.drag &&
      Math.abs(s.swing) < 0.002 && Math.abs(s.swingV) < 0.004 &&
      Math.abs(s.length - REST) < 0.4 && Math.abs(s.lengthV) < 0.5 &&
      Math.abs(s.tilt) < 0.002 && Math.abs(s.tiltV) < 0.004;
    if (still) stop();
    else s.frame = requestAnimationFrame(step);
  };

  const start = () => {
    const s = state.current;
    if (reducedMotion()) return;
    hangRef.current.setAttribute("data-moving", "");
    if (s.frame) return;
    s.last = performance.now();
    s.frame = requestAnimationFrame(step);
  };

  // Stops the swing when the visitor leaves the page.
  useEffect(() => {
    const s = state.current;
    return () => {
      cancelAnimationFrame(s.frame);
      s.frame = 0;
    };
  }, []);

  const onPointerDown = (event) => {
    if (event.button) return; // only the main mouse button
    const s = state.current;
    const zone = zoneRef.current.getBoundingClientRect();
    const x = zone.left + zone.width / 2; // the strap hangs from the middle of the top
    badgeRef.current.setPointerCapture(event.pointerId);
    s.moved = 0;
    s.drag = {
      x,
      y: zone.top,
      // Where the badge was held, so it doesn't jump to the pointer
      holdX: Math.sin(s.swing) * (s.length + ARM) - (event.clientX - x),
      holdY: Math.cos(s.swing) * (s.length + ARM) - (event.clientY - zone.top),
      startX: event.clientX,
      startY: event.clientY,
      time: performance.now(),
    };
    start();
  };

  const onPointerMove = (event) => {
    const s = state.current;
    const { drag } = s;
    if (!drag) return;
    const x = event.clientX - drag.x + drag.holdX;
    const y = Math.max(40, event.clientY - drag.y + drag.holdY);
    const swing = between(-0.42, Math.atan2(x, y) * 0.6, 0.42);
    const length = between(REST - 30, Math.hypot(x, y) - ARM, REST + 110);

    const now = performance.now();
    const time = Math.max(0.008, (now - drag.time) / 1000);
    s.swingV = ((swing - s.swing) / time) * 0.3;
    s.lengthV = ((length - s.length) / time) * 0.4;
    s.swing = swing;
    s.length = length;
    s.moved = Math.max(s.moved, Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY));
    drag.time = now;
    if (reducedMotion()) draw();
  };

  const letGo = (pulled) => {
    const s = state.current;
    if (!s.drag) return;
    s.drag = null;
    if (reducedMotion()) stop();
    else start();
    if (pulled) onPull();
  };

  // A tap is handled by onClick, which the browser sends right after this.
  const onPointerUp = () => {
    const s = state.current;
    letGo(s.moved >= TAP && s.length - REST > FULL_PULL);
  };

  // Taps, Enter, Space and screen readers all arrive here.
  const onClick = () => {
    const s = state.current;
    const wasDrag = s.moved >= TAP;
    s.moved = 0;
    if (wasDrag) return;
    s.lengthV += 650;
    s.swingV += 0.25;
    start();
    onPull();
  };

  // The mouse pushes the badge a little when it passes.
  const onPass = (event) => {
    const s = state.current;
    if (s.drag || event.pointerType !== "mouse" || reducedMotion()) return;
    const badge = badgeRef.current.getBoundingClientRect();
    const near =
      event.clientY > badge.top - 60 && event.clientY < badge.bottom + 60 &&
      Math.abs(event.clientX - (badge.left + badge.width / 2)) < badge.width;
    if (!near) return;
    s.swingV += event.movementX * 0.004;
    start();
  };

  return {
    zoneProps: { onPointerMove: onPass },
    badgeProps: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: () => letGo(false), onClick },
  };
}
