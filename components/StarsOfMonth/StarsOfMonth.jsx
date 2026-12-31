"use client";

import { useState } from "react";
import Photo from "@/components/Photo/Photo";
import SectionHead from "@/components/SectionHead/SectionHead";
import styles from "./StarsOfMonth.module.css";

// The letter and the star in a card's corner, like the letter and suit on a playing card.
// Stars are a J (joker). The leader of the month is an A (ace).
function Corner({ letter }) {
  return (
    <span className={styles.corner} aria-hidden="true">
      {letter}
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" />
      </svg>
    </span>
  );
}

// The month's stars as a fanned deck of cards, any number of them.
// The leader of the month (person.isLeader) has a green card.
// Tapping the front card shows the next one. Tapping a card behind it brings that one to the front.
export default function StarsOfMonth({ stars }) {
  const [front, setFront] = useState(0);
  const { month, people } = stars;
  const count = people.length;
  if (count === 0) return null;

  const several = count > 1;
  const hasLeader = people.some((person) => person.isLeader);
  const step = (by) => setFront((front + by + count) % count);

  return (
    <section className={styles.section} aria-labelledby="stars">
      <SectionHead id="stars" kicker={month} title="Stars of the month." />
      <p className={`hint ${styles.hint}`}>
        The {hasLeader ? "people" : "members"} who went the extra mile.{several && " Pick a card to see why."}
      </p>

      {/* The CSS works out each card's place in the fan from --behind and --depth */}
      <ul className={styles.deck} style={{ "--behind": Math.max(1, count - 1) }} data-single={!several || undefined}>
        {people.map((person, i) => {
          const depth = (i - front + count) % count; // 0 is the front card
          const isFront = depth === 0;
          const letter = person.isLeader ? "A" : "J";
          return (
            <li
              key={i}
              className={`${styles.card} ${person.isLeader ? styles.leader : ""}`}
              style={{ "--depth": depth, zIndex: count - depth }}
              data-front={isFront || undefined}
            >
              <div className={styles.face} aria-hidden={!isFront}>
                <Corner letter={letter} />
                <div className={styles.photo}>
                  <Photo photo={person} alt={`Photo of ${person.name}`} kind="person" seed={i + 31} />
                </div>
                <div className={styles.text}>
                  {person.isLeader && <p className={styles.tag}>Leader of the month</p>}
                  <h3>{person.name}</h3>
                  <p className={styles.team}>
                    {person.teamName}
                    {person.isLeader && " leader"}
                  </p>
                  <p className={styles.reason}>{person.reason}</p>
                </div>
                <Corner letter={letter} />
              </div>
              {/* For mouse and touch. The keyboard uses the buttons below the deck. */}
              {several && (
                <button
                  type="button"
                  className={styles.cover}
                  tabIndex={-1}
                  aria-label={isFront ? "Next star" : `Show ${person.name}`}
                  onClick={() => (isFront ? step(1) : setFront(i))}
                />
              )}
            </li>
          );
        })}
      </ul>

      {several && (
        <div className={styles.controls}>
          <button type="button" aria-label="Previous star" onClick={() => step(-1)}>
            ← Prev
          </button>
          <span aria-live="polite">
            <span className="sr-only">{people[front].name}, </span>
            {front + 1} / {count}
          </span>
          <button type="button" aria-label="Next star" onClick={() => step(1)}>
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
