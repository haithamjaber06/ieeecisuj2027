import JoinArea, { joinLead } from "@/components/JoinArea/JoinArea";
import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Join the chapter",
  description: "Join IEEE CIS UJ. No prerequisites, just curiosity.",
});

export default function JoinPage() {
  return (
    <div className="wrap">
      <div className={styles.top}>
        <div className={styles.intro}>
          <PageHead kicker="Membership application" title="Join the chapter." />
          <p className={styles.lead}>{joinLead}</p>
        </div>
        {/* Already optimized, so a normal <img> is enough. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.eid}
          src="/images/eid-sitting.webp"
          alt="EID, the chapter’s robot mascot, sitting and pointing down"
          width={520}
          height={576}
        />
      </div>
      <div className={styles.body}>
        <JoinArea />
      </div>
    </div>
  );
}
