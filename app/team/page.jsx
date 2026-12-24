import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Team",
  description: "Meet the committee and team leaders of IEEE CIS UJ.",
});

export default function TeamPage() {
  return (
    <div className="wrap">
      <PageHead kicker="The committee" title="The committee." />
      <p>This page is being built.</p>
    </div>
  );
}
