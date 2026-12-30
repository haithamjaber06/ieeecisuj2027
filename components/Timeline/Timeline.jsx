import Photo from "@/components/Photo/Photo";
import styles from "./Timeline.module.css";

// Earlier events, newest first (from content/timeline.json).
// The line fills while the visitor scrolls. That's done in CSS only, without JavaScript.
export default function Timeline({ events }) {
  return (
    <ol className={styles.list}>
      {events.map((event, i) => (
        <li key={event.id} className={styles.item}>
          <div className={styles.text}>
            <p className="kicker">{event.date}</p>
            <h3>{event.name}</h3>
            <p>{event.text}</p>
          </div>
          {/* The box takes the photo's own shape, so nobody at the edges is cut off */}
          <div
            className={styles.photo}
            style={event.width ? { aspectRatio: `${event.width} / ${event.height}` } : undefined}
          >
            <Photo photo={event} alt={`Photo of ${event.name}`} seed={41 + i * 7} />
          </div>
        </li>
      ))}
    </ol>
  );
}
