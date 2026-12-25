import { useEffect, useRef } from "react";
import { useOnScreen } from "./useOnScreen";

const INTRO = 1600; // milliseconds

// Moves the line between two layers: by dragging, by touch, or with the arrow keys on the knob.
// The position goes into the CSS variable --x through a ref, so React doesn't re-render while dragging.
// - boxRef: the element that holds both layers
// - knobRef: the round handle (role="slider")
// - pullerRef: the small character. It gets data-left and data-pull while the line moves
export function useSplitSlider(boxRef, knobRef, pullerRef) {
  const line = useRef({ x: 50, dragging: false, touched: false, frame: 0, rest: 0 });

  const moveTo = (value) => {
    const x = Math.max(0, Math.min(100, value));
    const change = x - line.current.x;
    line.current.x = x;
    boxRef.current.style.setProperty("--x", `${x}%`);
    knobRef.current.setAttribute("aria-valuenow", Math.round(x));

    // The character faces the way the line moves, and stops walking when it stops.
    if (Math.abs(change) < 0.05) return;
    const puller = pullerRef.current;
    puller.toggleAttribute("data-left", change < 0);
    puller.toggleAttribute("data-pull", true);
    clearTimeout(line.current.rest);
    line.current.rest = setTimeout(() => puller.removeAttribute("data-pull"), 180);
  };

  const moveToPointer = (event) => {
    const box = boxRef.current.getBoundingClientRect();
    moveTo(((event.clientX - box.left) / box.width) * 100);
  };

  // The visitor takes over: stop the opening animation.
  const takeOver = () => {
    line.current.touched = true;
    cancelAnimationFrame(line.current.frame);
  };

  const canAnimate = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Opening animation: all code at first, then the line sweeps to the middle the first time it's seen.
  useEffect(() => {
    const current = line.current;
    if (canAnimate() && !current.touched) {
      current.x = 100;
      boxRef.current.style.setProperty("--x", "100%");
    }
    return () => {
      cancelAnimationFrame(current.frame);
      clearTimeout(current.rest);
    };
  }, [boxRef]);

  useOnScreen(
    boxRef,
    (entry) => {
      if (entry.intersectionRatio < 0.5 || line.current.touched || !canAnimate()) return;
      line.current.touched = true; // plays only once
      let startTime;
      const step = (now) => {
        startTime ??= now;
        const time = Math.min((now - startTime) / INTRO, 1);
        moveTo(100 - 50 * (1 - (1 - time) ** 3));
        if (time < 1) line.current.frame = requestAnimationFrame(step);
      };
      line.current.frame = requestAnimationFrame(step);
    },
    { threshold: 0.5 },
  );

  const onPointerDown = (event) => {
    if (event.button) return; // only the main mouse button
    takeOver();
    line.current.dragging = true;
    boxRef.current.setPointerCapture(event.pointerId);
    // On touch, wait for a sideways move, so scrolling past doesn't move the line.
    if (event.pointerType === "mouse") moveToPointer(event);
  };

  const onPointerMove = (event) => {
    if (line.current.dragging) moveToPointer(event);
  };

  const stopDragging = () => {
    line.current.dragging = false;
  };

  const onKeyDown = (event) => {
    const { x } = line.current;
    const targets = {
      ArrowLeft: x - 5,
      ArrowDown: x - 5,
      ArrowRight: x + 5,
      ArrowUp: x + 5,
      Home: 0,
      End: 100,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    takeOver();
    moveTo(targets[event.key]);
  };

  return {
    boxProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: stopDragging,
      onPointerCancel: stopDragging,
    },
    knobProps: { onKeyDown },
  };
}
