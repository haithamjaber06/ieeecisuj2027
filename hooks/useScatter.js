import { useEffect } from "react";

const GOOD_GAP = 18; // pixels between two items
const TRIES = 400;

// The empty space between two boxes. Below 0, they overlap.
function gapBetween(a, b) {
  const across = Math.max(a.x - b.x - b.width, b.x - a.x - a.width);
  const down = Math.max(a.y - b.y - b.height, b.y - a.y - a.height);
  return Math.max(across, down);
}

// Puts the children of an element in random spots that don't overlap.
// It takes the first try with enough space, or the best of 400.
export function useScatter(ref) {
  useEffect(() => {
    const field = ref.current;
    let lastSize = "";

    const scatter = () => {
      const { clientWidth: width, clientHeight: height } = field;
      const size = `${width} x ${height}`;
      if (!width || size === lastSize) return;
      lastSize = size;

      const items = [...field.children];
      let best = [];
      let bestGap = -Infinity;
      for (let i = 0; i < TRIES && bestGap < GOOD_GAP; i++) {
        const boxes = items.map(({ offsetWidth, offsetHeight }) => ({
          x: Math.random() * Math.max(0, width - offsetWidth),
          y: 8 + Math.random() * Math.max(0, height - offsetHeight - 16),
          width: offsetWidth,
          height: offsetHeight,
        }));
        const gaps = boxes.flatMap((a, k) => boxes.slice(k + 1).map((b) => gapBetween(a, b)));
        const gap = Math.min(GOOD_GAP, ...gaps);
        if (gap > bestGap) {
          bestGap = gap;
          best = boxes;
        }
      }
      items.forEach((item, i) => {
        item.style.left = `${best[i].x}px`;
        item.style.top = `${best[i].y}px`;
      });
    };

    // Runs once at the start, and again when the size changes, for example when a phone is turned.
    const observer = new ResizeObserver(scatter);
    observer.observe(field);
    return () => observer.disconnect();
  }, [ref]);
}
