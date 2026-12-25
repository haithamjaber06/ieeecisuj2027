import PartnerLogo from "@/components/PartnerLogo/PartnerLogo";
import styles from "./PartnerCard.module.css";

// A main partner's card. The four looks repeat, so any number of cards works.
export default function PartnerCard({ partner }) {
  return (
    <li className={styles.card}>
      <p className={styles.category}>{partner.category}</p>
      {/* The name is right below, so the logo needs no alt text */}
      <PartnerLogo partner={partner} alt="" className={styles.logo} />
      <h3>{partner.name}</h3>
      <p className={styles.text}>{partner.text}</p>
    </li>
  );
}
