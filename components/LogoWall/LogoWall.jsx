import PartnerLogo from "@/components/PartnerLogo/PartnerLogo";
import styles from "./LogoWall.module.css";

// A grid of partner logos, any number of them. It gets taller as partners are added. A partner without a logo shows its name.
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
