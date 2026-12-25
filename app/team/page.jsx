import BehindWebsite from "@/components/BehindWebsite/BehindWebsite";
import CommitteeSlides from "@/components/CommitteeSlides/CommitteeSlides";
import JoinSteps from "@/components/JoinSteps/JoinSteps";
import LeaderCards from "@/components/LeaderCards/LeaderCards";
import { committee, leaders, webmaster } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Team",
  description: "Meet the committee and team leaders of IEEE CIS UJ.",
});

export default function TeamPage() {
  return (
    <div className="wrap">
      <CommitteeSlides people={committee} />
      {leaders.length > 0 && <LeaderCards leaders={leaders} />}
      <JoinSteps />
      {/* The "Wanted: you." badge panel goes here (Join step) */}
      <BehindWebsite webmaster={webmaster} />
    </div>
  );
}
