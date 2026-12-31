import JoinForm from "@/components/JoinForm/JoinForm";
import { joinIsOpen, joinTeams, site } from "@/lib/content";
import styles from "./JoinArea.module.css";

const SOCIAL_NAMES = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube" };

// The line under the title, wherever the form is shown
export const joinLead = joinIsOpen
  ? "No prerequisites, just curiosity. It takes about two minutes."
  : "Applications are closed right now. Follow us to hear when they open again.";

// The join form, or the social links when applications are closed.
// Used on the Join page and under the badge on the Team page.
export default function JoinArea() {
  if (joinIsOpen) {
    const { formId, fields } = site.join;
    return <JoinForm teams={joinTeams} google={{ formId, fields }} instagram={site.social.instagram} />;
  }

  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <ul className={styles.socials}>
      {socials.map(([id, url]) => (
        <li key={id}>
          <a className="btn btn-ghost" href={url} target="_blank" rel="noopener">
            {SOCIAL_NAMES[id]}
          </a>
        </li>
      ))}
    </ul>
  );
}
