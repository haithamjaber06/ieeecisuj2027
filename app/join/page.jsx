import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Join the chapter",
  description: "Join IEEE CIS UJ. No prerequisites, just curiosity.",
});

export default function JoinPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Membership application" title="Join the chapter." />
      <p>This page is being built.</p>
    </div>
  );
}
