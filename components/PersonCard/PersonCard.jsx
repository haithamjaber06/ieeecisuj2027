import LinkedInIcon from "@/components/LinkedInIcon/LinkedInIcon";
import Photo from "@/components/Photo/Photo";
import RevealCard, { Details, Summary } from "@/components/RevealCard/RevealCard";
import styles from "./PersonCard.module.css";

const TILTS = [-3, 2.2, -1.6, 2.8, -2.4, 1.8, -2.8, 2.4, -1.2]; // degrees

// A tilted photo card for a leader or a star.
// - person: from lib/content.js
// - index: the card's place in the row, from 0. It sets the tilt and the card number
// - text: shown when the card is open (a leader's bio or a star's reason)
// - star: shows a star in the corner instead of the number
export default function PersonCard({ person, index, text, star = false }) {
  // Without a photo, every third card has a blue background.
  const filled = !person.src && index % 3 === 2;

  return (
    <RevealCard
      label={person.name}
      className={`${styles.card} ${filled ? styles.filled : ""}`}
      style={{ "--tilt": `${TILTS[index % TILTS.length]}deg` }}
      action={person.links?.linkedin && <LinkedInIcon name={person.name} url={person.links.linkedin} />}
    >
      <Photo photo={person} alt={`Photo of ${person.name}`} kind="person" seed={index + 7} filled={filled} />
      {star ? (
        <svg className={styles.star} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" />
        </svg>
      ) : (
        <span className={styles.number} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <Summary className={styles.name}>
        <b>{person.name}</b>
        <span>{person.teamName}</span>
      </Summary>
      <Details className={styles.text}>{text}</Details>
    </RevealCard>
  );
}
