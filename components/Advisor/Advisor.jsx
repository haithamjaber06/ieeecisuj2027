import LinkedInIcon from "@/components/LinkedInIcon/LinkedInIcon";
import Photo from "@/components/Photo/Photo";
import styles from "./Advisor.module.css";

// The faculty advisor's own section, at the top of the Team page
export default function Advisor({ person }) {
  return (
    <section className={styles.section} aria-labelledby="advisor">
      <p className="kicker">Meet the team</p>
      <h1 id="advisor">Our advisor.</h1>
      <article className={styles.card}>
        <div className={styles.picture}>
          <Photo photo={person} alt={`Photo of ${person.name}`} kind="person" seed={51} loading="eager" />
        </div>
        <div className={styles.text}>
          <div className={styles.name}>
            <h2>{person.name}</h2>
            <LinkedInIcon name={person.name} url={person.links?.linkedin} />
          </div>
          <p className="kicker">{person.role}</p>
          <p className={styles.bio}>{person.bio}</p>
        </div>
      </article>
    </section>
  );
}
