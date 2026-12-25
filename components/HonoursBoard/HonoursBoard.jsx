import RevealCard, { Details, Summary } from "@/components/RevealCard/RevealCard";
import SectionHead from "@/components/SectionHead/SectionHead";
import styles from "./HonoursBoard.module.css";

// The chapter's awards. The layout is made for three cards, with the raised one in the middle.
export default function HonoursBoard({ honours }) {
  return (
    <section className={styles.section} aria-labelledby="honours">
      <SectionHead id="honours" kicker="Recognition & impact" title="The honours board." />
      <ul className={styles.grid}>
        {honours.map((honour) => (
          <li key={honour.title} className={honour.raised ? styles.raisedItem : undefined}>
            <RevealCard
              label={honour.title}
              className={`${styles.card} ${honour.raised ? styles.raised : ""}`}
            >
              {honour.stamp && <span className={styles.stamp}>{honour.stamp}</span>}
              <p className={`mono ${styles.label}`}>{honour.label}</p>
              <p className={styles.big}>
                {honour.big}
                <sup>{honour.small}</sup>
              </p>
              <h3>{honour.title}</h3>
              <Details className={styles.details}>{honour.details}</Details>
              <Summary className={styles.more}>
                <span className="mono" aria-hidden="true">
                  + Details
                </span>
              </Summary>
            </RevealCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
