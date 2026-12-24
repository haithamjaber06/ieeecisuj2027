import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Events",
  description: "AI Expo, AI Week and the other big events built by IEEE CIS UJ.",
});

export default function EventsPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Flagship events" title="Our biggest days.">
        The events the chapter built from the ground up.
      </PageHead>
      <p>This page is being built.</p>
    </div>
  );
}
