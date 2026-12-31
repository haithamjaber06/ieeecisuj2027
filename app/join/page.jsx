import JoinForm from "@/components/JoinForm/JoinForm";
import PageHead from "@/components/PageHead/PageHead";
import { joinIsOpen, joinTeams, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Join the chapter",
  description: "Join IEEE CIS UJ. No prerequisites, just curiosity.",
});

const SOCIAL_NAMES = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube" };

export default function JoinPage() {
  const { formId, fields } = site.join;
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <div className="wrap">
      <div className={styles.top}>
        <div className={styles.intro}>
          <PageHead kicker="Membership application" title="Join the chapter." />
          <p className={styles.lead}>
            {joinIsOpen
              ? "No prerequisites, just curiosity. It takes about two minutes."
              : "Applications are closed right now. Follow us to hear when they open again."}
          </p>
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
        {joinIsOpen ? (
          <JoinForm teams={joinTeams} google={{ formId, fields }} instagram={site.social.instagram} />
        ) : (
          <ul className={styles.socials}>
            {socials.map(([id, url]) => (
              <li key={id}>
                <a className="btn btn-ghost" href={url} target="_blank" rel="noopener">
                  {SOCIAL_NAMES[id]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
