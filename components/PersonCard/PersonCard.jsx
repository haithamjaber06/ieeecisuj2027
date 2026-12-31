import LinkedInIcon from "@/components/LinkedInIcon/LinkedInIcon";
import Photo from "@/components/Photo/Photo";
import RevealCard, { Details, Summary } from "@/components/RevealCard/RevealCard";
import styles from "./PersonCard.module.css";

const TILTS = [-3, 2.2, -1.6, 2.8, -2.4, 1.8, -2.8, 2.4, -1.2]; // degrees

// A tilted photo card for a team leader.
// - person: from lib/content.js
// - index: the card's place in the row, from 0. It sets the tilt and the card number
// - text: shown when the card is open (the leader's bio)
// The leader of the month (person.award) gets a straight card with a green border and a ribbon.
export default function PersonCard({ person, index, text }) {
  // Without a photo, every third card has a blue background.
  const filled = !person.src && index % 3 === 2;
  const { award } = person;

  return (
    <RevealCard
      label={person.name}
      className={`${styles.card} ${filled ? styles.filled : ""} ${award ? styles.winner : ""}`}
      style={{ "--tilt": award ? "0deg" : `${TILTS[index % TILTS.length]}deg` }}
      action={person.links?.linkedin && <LinkedInIcon name={person.name} url={person.links.linkedin} />}
    >
      <Photo photo={person} alt={`Photo of ${person.name}`} kind="person" seed={index + 7} filled={filled} />
      <span className={styles.number} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      {award && (
        <Summary className={styles.ribbon}>
          <b>Leader of the month</b>
          <span>{award.month}</span>
        </Summary>
      )}
      <Summary className={styles.name}>
        <b>{person.name}</b>
        <span>{person.teamName} leader</span>
      </Summary>
      <Details className={styles.text}>
        {award && <p className={styles.reason}>{award.reason}</p>}
        {text}
      </Details>
    </RevealCard>
  );
}
