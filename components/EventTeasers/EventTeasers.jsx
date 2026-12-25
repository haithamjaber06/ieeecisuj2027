import Link from "next/link";
import Photo from "@/components/Photo/Photo";
import SectionHead from "@/components/SectionHead/SectionHead";
import styles from "./EventTeasers.module.css";

// The two newest events. Each card opens that event on the Events page.
export default function EventTeasers({ events }) {
  return (
    <section className={styles.section} aria-labelledby="flagship">
      <SectionHead id="flagship" kicker="Flagship events" title="Made by the chapter." />
      <ul className={styles.grid}>
        {events.slice(0, 2).map((event, i) => (
          <li key={event.id}>
            <Link className={styles.card} href={`/events#${event.id}`}>
              {/* The first photo in events.json. The text already says what it is, so alt is empty. */}
              <Photo photo={event.photos[0] ?? { src: "" }} alt="" seed={11 + i * 13} />
              <span className={styles.text}>
                <span className={`mono ${styles.date}`}>{event.date}</span>
                <b>{event.name}</b>
                <span className={styles.facts}>
                  {event.stats.map((stat) => (
                    <span key={stat.label}>
                      <strong>{stat.value}</strong> {stat.label.toLowerCase()}
                    </span>
                  ))}
                </span>
                <span className={styles.go}>See {event.name} →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
