"use client";

import { useRef, useState } from "react";
import Section from "@/components/Section/Section";
import SectionHead from "@/components/SectionHead/SectionHead";
import { useScatter } from "@/hooks/useScatter";
import Seal from "./Seal";
import styles from "./HonoursBoard.module.css";

const ARROWS = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

// The chapter's awards. The floating icons on the right choose which award the page on the left shows.
// The icons land in new random spots on every visit. The "raised" award is the largest and shows first.
export default function HonoursBoard({ honours }) {
  const field = useRef(null);
  const [selected, setSelected] = useState(Math.max(0, honours.findIndex((h) => h.raised)));
  useScatter(field);

  const onKeyDown = (event) => {
    const by = ARROWS[event.key];
    if (!by) return;
    event.preventDefault();
    const next = (selected + by + honours.length) % honours.length;
    setSelected(next);
    field.current.children[next].focus();
  };

  return (
    <Section className={styles.section} aria-labelledby="honours">
      <SectionHead id="honours" kicker="Recognition & impact" title="The honours board." />
      <p className={`hint ${styles.hint}`}>Pick an icon to read about the award.</p>

      <div className={styles.board}>
        <div ref={field} className={styles.field} role="tablist" aria-labelledby="honours" onKeyDown={onKeyDown}>
          {honours.map((honour, i) => (
            <button
              key={honour.title}
              type="button"
              role="tab"
              id={`award-tab-${i}`}
              aria-controls={`award-${i}`}
              aria-selected={i === selected}
              tabIndex={i === selected ? 0 : -1}
              className={`${styles.pick} ${honour.raised ? styles.large : ""}`}
              onClick={() => setSelected(i)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setSelected(i)}
            >
              <span className={styles.float}>
                <Seal icon={honour.icon} />
                <span className={styles.name}>{honour.shortTitle}</span>
              </span>
            </button>
          ))}
        </div>

        {/* All the awards share one spot, so the page keeps its size when the award changes */}
        <div className={styles.page}>
          {honours.map((honour, i) => (
            <div
              key={honour.title}
              role="tabpanel"
              id={`award-${i}`}
              aria-labelledby={`award-tab-${i}`}
              data-shown={i === selected || undefined}
            >
              <Seal icon={honour.icon}>
                <span className={`${styles.big} ${honour.big.length > 1 ? styles.wide : ""}`}>
                  {honour.big}
                  <sup>{honour.small}</sup>
                </span>
              </Seal>
              <h3>{honour.title}</h3>
              <p className="kicker">{honour.label}</p>
              <p className={styles.details}>{honour.details}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
