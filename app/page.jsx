import Image from "next/image";
import styles from "./page.module.css";

// Temporary page. The real Home page replaces it.
export default function HomePage() {
  return (
    <main className={`wrap ${styles.main}`}>
      <Image
        src="/logos/ieee-cis-uj.webp"
        alt="IEEE Computational Intelligence Society, University of Jordan"
        width={131}
        height={48}
        preload
      />
      <h1 className={styles.title}>
        IEEE <span>CIS</span> UJ
      </h1>
      <p className="mono">New website coming soon</p>
    </main>
  );
}
