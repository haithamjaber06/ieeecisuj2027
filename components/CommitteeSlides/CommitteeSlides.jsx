"use client";

import { useRef, useState } from "react";
import LinkedInIcon from "@/components/LinkedInIcon/LinkedInIcon";
import Photo from "@/components/Photo/Photo";
import { useAutoStep } from "@/hooks/useAutoStep";
import styles from "./CommitteeSlides.module.css";

const twoDigits = (number) => String(number).padStart(2, "0");

// The committee: one person in the main spot, and everyone else as smaller cards beside it.
// Picking a card, or using the buttons, puts that person in the main spot.
// It moves to the next person by itself until the visitor's first click or tap.
// first: true when this is the first section on the page, so its title is the page's main heading
export default function CommitteeSlides({ people, first = false }) {
  const Title = first ? "h1" : "h2";
  const area = useRef(null);
  const picture = useRef(null);
  const [selected, setSelected] = useState(0);
  const [touched, setTouched] = useState(false); // true after the visitor's first click or tap

  const count = people.length;
  const several = count > 1;
  const others = people.map((_, i) => i).filter((i) => i !== selected);
  const step = (by) => setSelected((i) => (i + by + count) % count);

  useAutoStep(area, () => step(1), { delay: 6000, enabled: several && !touched });

  const move = (by) => {
    setTouched(true);
    step(by);
  };

  const pick = (i) => {
    setTouched(true);
    setSelected(i);
    // On phones the cards are below the main spot, so go back up to it.
    if (picture.current.getBoundingClientRect().top < 62) picture.current.scrollIntoView();
  };

  return (
    <div ref={area} className={styles.area} data-single={!several || undefined}>
      <div className={styles.main}>
        {first && <p className="kicker">Meet the team</p>}
        <Title className={styles.title}>The committee.</Title>
        <div ref={picture} className={styles.picture}>
          {/* The key makes React start fresh for each person, so a missing photo gets a new drawing */}
          <Photo
            key={selected}
            photo={people[selected]}
            alt={`Photo of ${people[selected].name}`}
            kind="person"
            seed={selected + 51}
            loading="eager"
          />
          {several && (
            <span className={styles.count}>
              {twoDigits(selected + 1)} / {twoDigits(count)}
            </span>
          )}
        </div>
      </div>

      <div className={styles.about}>
        {/* All the texts share one spot, so the buttons don't jump when the person changes */}
        <div className={styles.texts} aria-live={touched ? "polite" : "off"}>
          {people.map((person, i) => (
            <article key={i} data-shown={i === selected || undefined}>
              <div className={styles.name}>
                <h2>{person.name}</h2>
                <LinkedInIcon name={person.name} url={person.links?.linkedin} />
              </div>
              <p className="kicker">{person.role}</p>
              <p className={styles.bio}>{person.bio}</p>
            </article>
          ))}
        </div>
        {several && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous person" onClick={() => move(-1)}>
              ← Prev
            </button>
            <div className={styles.dots} aria-hidden="true">
              {people.map((_, i) => (
                <i key={i} data-on={i === selected || undefined} />
              ))}
            </div>
            <button type="button" aria-label="Next person" onClick={() => move(1)}>
              Next →
            </button>
          </div>
        )}
      </div>

      {several && (
        <div className={styles.others}>
          <div className={styles.othersHead}>
            <h2>Also on the committee.</h2>
            <p className="hint">Pick a card to read about them.</p>
          </div>
          <div className={styles.cards}>
            {/* The buttons stay in place and only their content changes, so keyboard focus is kept */}
            {others.map((i, place) => (
              <button key={place} type="button" className={styles.card} onClick={() => pick(i)}>
                <span className={styles.thumb}>
                  <Photo key={i} photo={people[i]} alt="" kind="person" seed={i + 51} />
                </span>
                <span className={styles.cardText}>
                  <b>{people[i].name}</b>
                  <span>{people[i].role}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
