import MomentsScreen from "@/components/MomentsScreen/MomentsScreen";
import PageHead from "@/components/PageHead/PageHead";
import Section from "@/components/Section/Section";
import WorkshopFiles from "@/components/WorkshopFiles/WorkshopFiles";
import { moments, workshopFolders } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Workshops & moments",
  description: "Workshops by IEEE CIS UJ on AI and related skills, and moments from the team.",
});

export default function WorkshopsPage() {
  const hasWorkshops = workshopFolders.length > 0;

  return (
    <div className="wrap">
      <Section className={styles.files}>
        <PageHead kicker="The archive" title="The workshop files.">
          {hasWorkshops
            ? "Every workshop, filed by topic. Pull out a folder, then open a workshop to read it."
            : "New workshops are coming soon."}
        </PageHead>
        {hasWorkshops && <WorkshopFiles folders={workshopFolders} />}
      </Section>

      {moments.length > 0 && (
        <Section className={styles.moments} aria-labelledby="moments">
          <header className={styles.head}>
            <div>
              <p className="kicker">The darkroom</p>
              <h2 id="moments">
                Team <em>moments.</em>
              </h2>
            </div>
            <p>The nights the team made happen, on screen.</p>
          </header>
          <MomentsScreen moments={moments} />
        </Section>
      )}
    </div>
  );
}
