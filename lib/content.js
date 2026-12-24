// The one place where pages get their content. Pages import from here, never from content/ directly.
// Use this file in server components only, so the content isn't sent to the phone twice.
import chip from "@/content/chip.json";
import events from "@/content/events.json";
import faq from "@/content/faq.json";
import honours from "@/content/honours.json";
import moments from "@/content/moments.json";
import partners from "@/content/partners.json";
import people from "@/content/people.json";
import site from "@/content/site.json";
import starsFile from "@/content/stars.json";
import stats from "@/content/stats.json";
import teamsFile from "@/content/teams.json";
import workshops from "@/content/workshops.json";

export { chip, events, faq, honours, moments, site, stats, workshops };

const byOrder = (a, b) => a.order - b.order;

export const teams = [...teamsFile].sort(byOrder);

// Finds a team by its id. A wrong id stops the build, so a typo never reaches the live site.
function findTeam(id, usedBy) {
  const team = teams.find((t) => t.id === id);
  if (!team) throw new Error(`${usedBy}: there is no team with the id "${id}" in content/teams.json`);
  return team;
}

export const committee = people.filter((p) => p.group === "committee").sort(byOrder);

export const leaders = people
  .filter((p) => p.group === "leader")
  .sort(byOrder)
  .map((p) => ({ ...p, teamName: findTeam(p.team, "content/people.json").name }));

export const stars = {
  month: starsFile.month,
  people: starsFile.people.map((p) => ({
    ...p,
    teamName: findTeam(p.team, "content/stars.json").name,
  })),
};

export const mainPartners = partners.filter((p) => p.type === "main");
export const expoPartners = partners.filter((p) => p.type === "expo" && p.featured);
