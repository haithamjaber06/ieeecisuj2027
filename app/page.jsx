import ChipAnatomy from "@/components/ChipAnatomy/ChipAnatomy";
import EventTeasers from "@/components/EventTeasers/EventTeasers";
import Hero from "@/components/Hero/Hero";
import HonoursBoard from "@/components/HonoursBoard/HonoursBoard";
import StarsOfMonth from "@/components/StarsOfMonth/StarsOfMonth";
import Stats from "@/components/Stats/Stats";
import TeamStack from "@/components/TeamStack/TeamStack";
import { chip, events, honours, site, stars, stats, teamLayers } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <Hero />
        <Stats stats={stats} />
        <HonoursBoard honours={honours} />
        <EventTeasers events={events} />
        <StarsOfMonth stars={stars} />
      </div>
      <ChipAnatomy chip={chip} year={site.year} />
      <TeamStack teams={teamLayers} year={site.year} />
    </>
  );
}
