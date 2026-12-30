import BecomePartner from "@/components/BecomePartner/BecomePartner";
import LogoWall from "@/components/LogoWall/LogoWall";
import PageHead from "@/components/PageHead/PageHead";
import PartnerCard from "@/components/PartnerCard/PartnerCard";
import Section from "@/components/Section/Section";
import { expoPartners, mainPartners, site, weekPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Partners",
  description: "The organisations that support IEEE CIS UJ, and how to become a partner.",
});

export default function PartnersPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Alliance network" title="Our partners.">
        The organisations that back the chapter’s workshops, events and members.
      </PageHead>

      {mainPartners.length > 0 && (
        <Section aria-labelledby="main-partners">
          <h2 id="main-partners" className={`mono ${styles.label}`}>
            Our main partners
          </h2>
          <ul className={styles.cards}>
            {mainPartners.map((partner) => (
              <PartnerCard key={partner.name} partner={partner} />
            ))}
          </ul>
        </Section>
      )}

      {expoPartners.length > 0 && (
        <section className={styles.event} aria-labelledby="expo-partners">
          <h2 id="expo-partners">AI Expo partners.</h2>
          <LogoWall partners={expoPartners} />
        </section>
      )}

      {weekPartners.length > 0 && (
        <section className={styles.event} aria-labelledby="week-partners">
          <h2 id="week-partners">AI Week partners.</h2>
          <LogoWall partners={weekPartners} />
        </section>
      )}

      <BecomePartner email={site.email} />
    </div>
  );
}
