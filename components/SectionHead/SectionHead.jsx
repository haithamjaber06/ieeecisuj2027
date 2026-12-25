import styles from "./SectionHead.module.css";

// The small label and the big title above a Home section.
// - id: the section uses it in aria-labelledby, so screen readers can name the section
export default function SectionHead({ id, kicker, title }) {
  return (
    <div className={styles.head}>
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}
