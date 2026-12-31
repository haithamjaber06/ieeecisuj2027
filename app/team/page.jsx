import Advisor from "@/components/Advisor/Advisor";
import CommitteeSlides from "@/components/CommitteeSlides/CommitteeSlides";
import JoinBenefits from "@/components/JoinBenefits/JoinBenefits";
import LeaderCards from "@/components/LeaderCards/LeaderCards";
import PageHead from "@/components/PageHead/PageHead";
import StarsOfMonth from "@/components/StarsOfMonth/StarsOfMonth";
import { advisor, committee, leaders, stars } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Team",
  description: "Meet the advisor, committee and team leaders of IEEE CIS UJ.",
});

export default function TeamPage() {
  return (
    <div className="wrap">
      {advisor && <Advisor person={advisor} />}
      {committee.length > 0 && <CommitteeSlides people={committee} first={!advisor} />}
      {!advisor && committee.length === 0 && (
        <div style={{ paddingBottom: 88 }}>
          <PageHead kicker="The people" title="Meet the team.">
            The committee and team leaders will be here soon.
          </PageHead>
        </div>
      )}
      {leaders.length > 0 && <LeaderCards leaders={leaders} />}
      <StarsOfMonth stars={stars} />
      <JoinBenefits />
      {/* The "Wanted: you." badge panel goes here (Join step) */}
    </div>
  );
}
