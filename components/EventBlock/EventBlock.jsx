import CountUp from "@/components/CountUp/CountUp";
import Photo from "@/components/Photo/Photo";
import styles from "./EventBlock.module.css";

// How many partners aren't named in the list: the "Partners" number minus the names.
function countMore(event) {
  const total = event.stats.find((stat) => stat.label.toLowerCase() === "partners");
  const more = parseInt(total?.value, 10) - event.partners.length;
  return more > 0 ? more : 0;
}

// One event: name, numbers, an optional highlight, photos (the first one is large), then its partners or programme.
// - seed: any number; it changes the drawings shown for missing photos
export default function EventBlock({ event, seed }) {
  const list = event.partners ?? event.programme ?? [];
  const more = event.partners ? countMore(event) : 0;

  return (
    <article className={styles.event} id={event.id} aria-labelledby={`${event.id}-title`}>
      <div className={styles.head}>
        <div>
          <p className="kicker">{event.date}</p>
          <h2 id={`${event.id}-title`}>{event.name}</h2>
          <p className={styles.text}>{event.text}</p>
        </div>
        <dl className={styles.stats}>
          {event.stats.map((stat) => (
            <div key={stat.label}>
              <dt>
                <CountUp value={stat.value} />
              </dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {event.highlight && (
        <section className={styles.highlight} aria-labelledby={`${event.id}-highlight`}>
          <div>
            <p className="kicker">{event.highlight.label}</p>
            <h3 id={`${event.id}-highlight`}>{event.highlight.title}</h3>
            <p className={styles.text}>{event.highlight.text}</p>
          </div>
          <ul>
            {event.highlight.points.map((point) => (
              <li key={point.title}>
                <h4>{point.title}</h4>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {event.photos.length > 0 && (
        <div className={styles.photos}>
          {event.photos.map((photo, i) => (
            <figure key={i}>
              <Photo photo={photo} alt={`${event.name}, photo ${i + 1}`} seed={seed + i * 5} />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {list.length > 0 && (
        <div className={styles.foot}>
          <h3 className="kicker">{event.partners ? "Partners included" : "On the programme"}</h3>
          <ul>
            {list.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {more > 0 && <li className={styles.more}>+ {more} more</li>}
          </ul>
        </div>
      )}
    </article>
  );
}
