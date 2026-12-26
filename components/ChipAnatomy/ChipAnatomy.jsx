import RevealCard, { Details, Summary } from "@/components/RevealCard/RevealCard";
import Section from "@/components/Section/Section";
import Traces from "./Traces";
import styles from "./ChipAnatomy.module.css";

// The core has 4 x 4 cells. Each number is the module that lights that cell up.
const CELLS = [0, 0, 1, 1, 0, 0, 1, 1, 2, 2, 3, 3, 2, 2, 3, 3];

// The chapter as a chip: four modules around a core. The layout is made for exactly four.
// Opening a module lights up its cells and its line. The CSS does that by matching data-module and data-part.
export default function ChipAnatomy({ chip, year }) {
  const modules = chip.modules.map((module, i) => (
    <div key={module.title} className={styles.module} data-module={i}>
      <RevealCard label={module.title} closeOnOutsideTap className={styles.card}>
        <p className="kicker">Module 0{i + 1}</p>
        <h3>{module.title}</h3>
        <Details className={styles.text}>{module.text}</Details>
        <Summary className={styles.more}>
          <span className="mono" aria-hidden="true">
            + Details
          </span>
        </Summary>
      </RevealCard>
    </div>
  ));

  return (
    <Section className={styles.section} aria-labelledby="chip">
      <Traces />
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className="kicker">The chip</p>
            <h2 id="chip">
              Anatomy of <em>a chapter.</em>
            </h2>
          </div>
          <p>{chip.intro}</p>
        </div>

        <div className={styles.board}>
          {modules.slice(0, 2)}
          <div className={styles.die} data-die aria-hidden="true">
            <div className={styles.core}>
              {CELLS.map((part, i) => (
                <i key={i} data-part={part} />
              ))}
            </div>
            <div className={styles.label}>
              <b>CIS·UJ</b>
              <span>Neural core · Rev {year % 100}</span>
            </div>
          </div>
          {modules.slice(2)}
        </div>
      </div>
    </Section>
  );
}
