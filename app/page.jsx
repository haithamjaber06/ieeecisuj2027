import EventTeasers from "@/components/EventTeasers/EventTeasers";
import Hero from "@/components/Hero/Hero";
import HonoursBoard from "@/components/HonoursBoard/HonoursBoard";
import StarsOfMonth from "@/components/StarsOfMonth/StarsOfMonth";
import Stats from "@/components/Stats/Stats";
import { events, honours, stars, stats } from "@/lib/content";

export default function HomePage() {
  return (
    <div className="wrap">
      <Hero />
      <Stats stats={stats} />
      <HonoursBoard honours={honours} />
      <EventTeasers events={events} />
      <StarsOfMonth stars={stars} />
      {/* The chip and the teams go here (step 4f-2) */}
    </div>
  );
}
