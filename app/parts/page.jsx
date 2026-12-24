import CountUp from "@/components/CountUp/CountUp";
import PersonCard from "@/components/PersonCard/PersonCard";
import Photo from "@/components/Photo/Photo";
import RevealCard, { Details, Summary } from "@/components/RevealCard/RevealCard";
import Section from "@/components/Section/Section";
import { events, honours, leaders, stars, stats } from "@/lib/content";
import styles from "./page.module.css";

// TEMPORARY: a page to test the shared parts. Delete app/parts/ before merging.
export const metadata = { title: "Parts test" };

export default function PartsPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <h1>Parts test</h1>
      <h2>CountUp</h2>
      <div className={styles.numbers}>
        {[...stats, ...events.flatMap((e) => e.stats)].map((s) => (
          <p key={s.label + s.value}>
            <b><CountUp value={s.value} /></b> {s.label}
          </p>
        ))}
      </div>
      <h2>Leaders (LinkedIn on all but the second)</h2>
      <div className={styles.cards}>
        {leaders.map((p, i) => {
          const person = {
            ...p,
            name: i === 0 ? "Abdulrahman Al-Khasawneh" : p.name,
            links: { linkedin: i === 1 ? "" : "https://www.linkedin.com/" },
          };
          return <PersonCard key={i} person={person} index={i} text={p.bio} />;
        })}
      </div>
      <h2>Stars</h2>
      <div className={styles.cards}>
        {stars.people.map((p, i) => <PersonCard key={i} person={p} index={i} text={p.reason} star />)}
      </div>
      <h2>RevealCard</h2>
      <RevealCard label={honours[0].title} className={styles.plain}>
        <h3>{honours[0].title}</h3>
        <Details>{honours[0].details}</Details>
        <Summary className="mono">+ Details</Summary>
      </RevealCard>
      <h2>Photo</h2>
      <div className={styles.photos}>
        <div><Photo photo={events[0].photos[0]} alt="" seed={11} /></div>
        <div><Photo photo={{ src: "/logos/ieee-cis-uj.webp", width: 131, height: 48 }} alt="Chapter logo as a test photo" /></div>
      </div>
      <h2>Section: the square stops when it&apos;s off screen</h2>
      <Section id="spin-section"><div className={styles.spin} /></Section>
    </div>
  );
}
