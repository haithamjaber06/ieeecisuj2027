import styles from "./page.module.css";

// Temporary page. The real Home page replaces it.
export default function HomePage() {
  return (
    <div className={`wrap ${styles.main}`}>
      <h1 className={styles.title}>
        IEEE <span>CIS</span> UJ
      </h1>
      <p className="mono">New website coming soon</p>
    </div>
  );
}
