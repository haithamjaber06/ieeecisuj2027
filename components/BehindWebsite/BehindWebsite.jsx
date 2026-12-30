import LinkedInIcon from "@/components/LinkedInIcon/LinkedInIcon";
import Section from "@/components/Section/Section";
import CodePortrait from "./CodePortrait";
import styles from "./BehindWebsite.module.css";

// The web master's spot at the end of every page (it's in app/layout.jsx). Everything comes from content/webmaster.json.
export default function BehindWebsite({ webmaster }) {
  return (
    <Section className={styles.section} aria-labelledby="behind-website">
      <h2 id="behind-website">Behind the website.</h2>
      <article className={styles.card}>
        <CodePortrait webmaster={webmaster} />
        <div className={styles.text}>
          <div className={styles.name}>
            <h3>{webmaster.name}</h3>
            <LinkedInIcon name={webmaster.name} url={webmaster.links.linkedin} />
          </div>
          <p className="kicker">{webmaster.role} · IEEE CIS UJ</p>
          <p className={styles.bio}>{webmaster.bio}</p>
          <p className={`hint ${styles.hint}`}>
            Every page has two sides. Drag across the portrait to see the code behind it.
          </p>
        </div>
      </article>
    </Section>
  );
}
