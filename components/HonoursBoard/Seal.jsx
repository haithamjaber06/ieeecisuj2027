import styles from "./HonoursBoard.module.css";

// Each icon name in content/honours.json has its own drawing and its own seal pattern.
// A seal is a set of ovals (their heights are in "ovals"), repeated "turns" times around the centre.
const DESIGNS = {
  code: {
    ovals: [38, 48, 58, 68, 78],
    turns: 3,
    icon: <path d="M7.5 6.5L2 12l5.5 5.5M16.5 6.5L22 12l-5.5 5.5M14 4l-4 16" />,
  },
  ribbon: {
    ovals: [44, 66],
    turns: 12,
    icon: (
      <>
        <circle cx="12" cy="9" r="6.5" />
        <circle cx="12" cy="9" r="3.2" />
        <path d="M8 14.3L6.5 22l5.5-3 5.5 3-1.5-7.7" />
      </>
    ),
  },
  calendar: {
    ovals: [40, 54, 68],
    turns: 5,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1.5" />
        <path d="M3 10h18M8 2.5V7M16 2.5V7M6.5 15.5h.01M9.25 15.5h.01M12 15.5h.01M14.75 15.5h.01M17.5 15.5h.01" />
      </>
    ),
  },
};

// The fine-line seal. Shows the icon in the middle, or the children if there are any.
export default function Seal({ icon, children }) {
  const { ovals, turns, icon: drawing } = DESIGNS[icon] ?? DESIGNS.ribbon;

  return (
    <span className={styles.seal}>
      <svg className={styles.lines} viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="98" />
        {Array.from({ length: turns }, (_, turn) => (
          <g key={turn} transform={`rotate(${(turn * 180) / turns})`}>
            {ovals.map((height) => (
              <ellipse key={height} rx="94" ry={height} />
            ))}
          </g>
        ))}
      </svg>
      {children ?? (
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          {drawing}
        </svg>
      )}
    </span>
  );
}
