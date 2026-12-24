import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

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
      <p>This page is being built.</p>
    </div>
  );
}
