import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.row}`}>
        <span className={styles.name}>IEEE CIS UJ</span>
        <span className={`mono ${styles.note}`}>
          © {site.year} IEEE CIS UJ · Student Branch Chapter, University of Jordan ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </span>
      </div>
    </footer>
  );
}
