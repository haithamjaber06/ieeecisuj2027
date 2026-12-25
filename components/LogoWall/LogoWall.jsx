import PartnerLogo from "@/components/PartnerLogo/PartnerLogo";
import styles from "./LogoWall.module.css";

// The grid of AI Expo partner logos. A partner without a logo shows its name.
export default function LogoWall({ partners }) {
  return (
    <ul className={styles.wall}>
      {partners.map((partner) => (
        <li key={partner.name}>
          <PartnerLogo
            partner={partner}
            alt={partner.name}
            className={styles.logo}
            fallback={<span className={styles.name}>{partner.name}</span>}
          />
        </li>
      ))}
    </ul>
  );
}
