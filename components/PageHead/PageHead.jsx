import styles from "./PageHead.module.css";

// The heading at the top of a page: small label, big title, and an optional line under it.
export default function PageHead({ kicker, title, children }) {
  return (
    <header className={styles.head}>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {children && <p className="hint">{children}</p>}
    </header>
  );
}
