import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Workshops & moments",
  description: "Workshops by IEEE CIS UJ on AI and related skills, and moments from the team.",
});

export default function WorkshopsPage() {
  return (
    <div className="wrap">
      <PageHead kicker="The archive" title="The workshop files." />
      <p>This page is being built.</p>
    </div>
  );
}
