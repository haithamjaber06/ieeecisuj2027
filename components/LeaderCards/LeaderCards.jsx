import PersonCard from "@/components/PersonCard/PersonCard";
import styles from "./LeaderCards.module.css";

const WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen",
  "Nineteen", "Twenty",
];

// Writes 9 as "Nine". Numbers above twenty stay as digits.
const inWords = (number) => WORDS[number] ?? String(number);

// The team leaders as tilted cards. The numbers in the headline are counted, never typed.
export default function LeaderCards({ leaders }) {
  const people = leaders.length;
  const teams = new Set(leaders.map((leader) => leader.team)).size;

  return (
    <section className={styles.section} aria-labelledby="leaders">
      <div className={styles.head}>
        <h2 id="leaders">
          {inWords(people)} {people === 1 ? "person" : "people"},<br />
          {inWords(teams).toLowerCase()} {teams === 1 ? "team" : "teams"},<br />
          <em>one chapter.</em>
        </h2>
        <p>
          The volunteers behind every workshop, post and event. No titles needed, just the person
          and the part they play. Hover or tap a card to meet them.
        </p>
      </div>
      <ul className={styles.row}>
        {leaders.map((leader, i) => (
          <li key={i}>
            <PersonCard person={leader} index={i} text={leader.bio} />
          </li>
        ))}
      </ul>
    </section>
  );
}
