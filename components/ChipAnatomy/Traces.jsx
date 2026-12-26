"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ChipAnatomy.module.css";

const PINS = 16; // how far the chip's pins stick out, in pixels

// Works out the lines from each module to the chip, and one from the chip to the bottom of the section.
function draw(section) {
  const area = section.getBoundingClientRect();
  const place = (element) => {
    const box = element.getBoundingClientRect();
    const [left, top] = [box.left - area.left, box.top - area.top];
    return { left, top, right: left + box.width, bottom: top + box.height, height: box.height };
  };

  const die = place(section.querySelector("[data-die]"));
  const center = (die.left + die.right) / 2;
  const lines = [...section.querySelectorAll("[data-module]")].map((element, i) => {
    const card = place(element);
    const onLeft = card.right < center;
    const start = onLeft ? card.right : card.left;
    const end = onLeft ? die.left - PINS : die.right + PINS;
    const middle = (card.top + card.bottom) / 2;
    const pin = die.top + die.height * (i < 2 ? 0.3 : 0.7);
    return `M${start} ${middle}H${(start + end) / 2}V${pin}H${end}`;
  });
  return {
    size: `0 0 ${area.width} ${area.height}`,
    lines,
    tail: `M${center} ${die.bottom + PINS}V${area.height}`,
    dot: { cx: center, cy: area.height - 30 },
  };
}

// The lines between the modules and the chip. The CSS hides them on narrow screens.
export default function Traces() {
  const svg = useRef(null);
  const [drawing, setDrawing] = useState(null);

  useEffect(() => {
    const section = svg.current.closest("section");
    // Runs once at the start, and again when the section changes size.
    const observer = new ResizeObserver(() => setDrawing(draw(section)));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={svg} className={styles.traces} viewBox={drawing?.size} aria-hidden="true">
      {drawing && (
        <>
          {drawing.lines.map((line, i) => (
            <path key={i} d={line} data-part={i} />
          ))}
          <path d={drawing.tail} />
          <circle {...drawing.dot} r="5" />
        </>
      )}
    </svg>
  );
}
