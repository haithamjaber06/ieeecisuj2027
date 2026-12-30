import EventBlock from "@/components/EventBlock/EventBlock";
import PageHead from "@/components/PageHead/PageHead";
import Timeline from "@/components/Timeline/Timeline";
import { events, timeline } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Events",
  description: "AI Expo, AI Week and the other big events built by IEEE CIS UJ.",
});

// Finds the year in a date like "1 & 3 October 2026".
const yearOf = (date) => date.match(/\b20\d\d\b/)?.[0];

export default function EventsPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Flagship events" title="Our biggest days.">
        The events the chapter built from the ground up.
      </PageHead>

      <nav className={styles.jump} aria-label="Events">
        {events.map((event) => (
          <a key={event.id} href={`#${event.id}`}>
            {event.name} <span>{yearOf(event.date)}</span>
          </a>
        ))}
        {timeline.length > 0 && <a href="#earlier">Earlier events</a>}
      </nav>

      {events.map((event, i) => (
        <EventBlock key={event.id} event={event} seed={11 + i * 13} />
      ))}

      {timeline.length > 0 && (
        <section id="earlier" className={styles.earlier} aria-labelledby="earlier-title">
          <p className="kicker">Earlier events</p>
          <h2 id="earlier-title">How we got here.</h2>
          <Timeline events={timeline} />
        </section>
      )}
    </div>
  );
}
