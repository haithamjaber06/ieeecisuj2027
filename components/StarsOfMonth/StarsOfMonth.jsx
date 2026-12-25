import PersonCard from "@/components/PersonCard/PersonCard";
import SectionHead from "@/components/SectionHead/SectionHead";
import styles from "./StarsOfMonth.module.css";

// The month's stars, any number of them. Without stars, the section is hidden.
export default function StarsOfMonth({ stars }) {
  if (stars.people.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="stars">
      <SectionHead id="stars" kicker={stars.month} title="Stars of the month." />
      <p className={`hint ${styles.hint}`}>
        The members who went the extra mile. Hover or tap a card to see why.
      </p>
      <ul className={styles.row}>
        {stars.people.map((person, i) => (
          <li key={i}>
            <PersonCard person={person} index={i} text={person.reason} star />
          </li>
        ))}
      </ul>
    </section>
  );
}
