import Link from "next/link";
import Photo from "@/components/Photo/Photo";
import SectionHead from "@/components/SectionHead/SectionHead";
import styles from "./EventTeasers.module.css";

// The two newest events. The link in each card opens that event on the Events page.
export default function EventTeasers({ events }) {
  return (
    <section className={styles.section} aria-labelledby="flagship">
      <SectionHead id="flagship" kicker="Flagship events" title="Made by the chapter." />
      <ul className={styles.grid}>
        {events.slice(0, 2).map((event, i) => (
          <li key={event.id}>
            <article className={styles.card}>
              {/* "homePhoto" in events.json, or else the first photo. The text already says what it is, so alt is empty. */}
              <Photo photo={event.photos.find((p) => p.photo === event.homePhoto) ?? event.photos[0] ?? { src: "" }} alt="" seed={11 + i * 13} />
              <div className={styles.text}>
                <p className={`mono ${styles.date}`}>{event.date}</p>
                <h3>{event.name}</h3>
                <p className={styles.facts}>
                  {event.stats.map((stat) => (
                    <span key={stat.label}>
                      <strong>{stat.value}</strong> {stat.label.toLowerCase()}
                    </span>
                  ))}
                </p>
                <Link className={styles.go} href={`/events#${event.id}`}>
                  See {event.name} →
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
