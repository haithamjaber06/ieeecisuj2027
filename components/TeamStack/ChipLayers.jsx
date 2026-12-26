import styles from "./TeamStack.module.css";

const cells = (count) => Array.from({ length: count }, (_, i) => <i key={i} />);

// Small parts around the edge of the power layer: [left, top] in percent
const CAPACITORS = [
  [8, 4], [26, 4], [64, 4], [84, 4],
  [8, 92], [30, 92], [60, 92], [84, 92],
  [2, 30], [2, 62], [91, 28], [91, 64],
];

// The eight layers of the chip, from top to bottom. The first one belongs to the first team, and so on.
export const LAYERS = [
  { name: "Integrated heat spreader", look: styles.lid },
  { name: "Compute die", look: styles.compute, inside: cells(16) },
  {
    name: "HBM memory stacks",
    look: styles.memory,
    inside: (
      <>
        <div className={styles.stack}>{cells(2)}</div>
        <div className={styles.processor} />
        <div className={styles.stack}>{cells(2)}</div>
      </>
    ),
  },
  { name: "Silicon interposer", look: styles.interposer },
  {
    name: "I/O & power delivery",
    look: styles.power,
    inside: CAPACITORS.map(([left, top]) => (
      <i key={`${left} ${top}`} style={{ left: `${left}%`, top: `${top}%` }} />
    )),
  },
  { name: "Package substrate & solder balls", look: styles.substrate },
  { name: "Socket & backplate", look: styles.socket, inside: <i /> },
  { name: "Motherboard", look: styles.motherboard, inside: cells(7) },
];

// How high a layer floats, in pixels. The active layer lifts a little, and the ones above it move out of the way.
function heightOf(level, activeLevel) {
  const resting = level * 20;
  if (level === activeLevel) return resting + 80;
  if (level > activeLevel) return resting + 260 + (level - activeLevel) * 50;
  return resting;
}

// The chip drawing, made only with CSS 3D. "active" is the layer to show, from 0 at the top.
export default function ChipLayers({ active, year }) {
  const levels = LAYERS.length - 1; // the motherboard is level 0, the lid is level 7

  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.plane}>
        <div className={styles.floor} />
        {LAYERS.map(({ name, look, inside }, i) => (
          <div
            key={name}
            className={`${styles.layer} ${look}`}
            style={{ transform: `translateZ(${heightOf(levels - i, levels - active)}px)` }}
            data-state={i === active ? "active" : i < active ? "removed" : undefined}
          >
            <div className={styles.part}>
              {i === 0 ? (
                <b>
                  CIS·UJ<small>IEEE · {year}</small>
                </b>
              ) : (
                inside
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
