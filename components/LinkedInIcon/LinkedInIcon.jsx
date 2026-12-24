import styles from "./LinkedInIcon.module.css";

// Opens a person's LinkedIn page in a new tab. Shows nothing if the link is empty.
export default function LinkedInIcon({ name, url }) {
  if (!url) return null;

  return (
    <a
      className={styles.link}
      href={url}
      target="_blank"
      rel="noopener"
      aria-label={`${name} on LinkedIn (opens in a new tab)`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M5 10v10M5 5.5v.1M10 20v-10M10 14c0-2.5 1.5-4 3.5-4S17 11.5 17 14v6" />
      </svg>
    </a>
  );
}
