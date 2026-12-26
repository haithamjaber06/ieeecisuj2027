// The one place where pages get their content. Pages import from here, never from content/ directly.
// Use this file in server components only, so the content isn't sent to the phone twice.
import { existsSync } from "node:fs";
import { join } from "node:path";
import chip from "@/content/chip.json";
import eventsFile from "@/content/events.json";
import faq from "@/content/faq.json";
import honours from "@/content/honours.json";
import momentsFile from "@/content/moments.json";
import partnersFile from "@/content/partners.json";
import people from "@/content/people.json";
import site from "@/content/site.json";
import starsFile from "@/content/stars.json";
import stats from "@/content/stats.json";
import teamsFile from "@/content/teams.json";
import webmasterFile from "@/content/webmaster.json";
import workshops from "@/content/workshops.json";

export { chip, faq, honours, site, stats, workshops };

// Adds "src", the image's address on the site, to an item from the content files.
// If the file isn't there, it prints a warning and the site shows the placeholder.
function withImage(item, folder, file = item.photo) {
  if (!file) return { ...item, src: "" };
  const src = `/${folder}/${file}`;
  if (existsSync(join(process.cwd(), "public", src))) return { ...item, src };
  console.warn(`Missing image: public${src}. The site shows a placeholder.`);
  return { ...item, src: "" };
}

const byOrder = (a, b) => a.order - b.order;

export const teams = [...teamsFile].sort(byOrder);

// Finds a team by its id. A wrong id stops the build, so a typo never reaches the live site.
function findTeam(id, usedBy) {
  const team = teams.find((t) => t.id === id);
  if (!team) throw new Error(`${usedBy}: there is no team with the id "${id}" in content/teams.json`);
  return team;
}

export const events = eventsFile.map((event) => ({
  ...event,
  photos: event.photos.map((p) => withImage(p, "photos/events")),
}));

export const moments = momentsFile.map((m) => withImage(m, "photos/moments"));

export const committee = people
  .filter((p) => p.group === "committee")
  .sort(byOrder)
  .map((p) => withImage(p, "photos/people"));

export const leaders = people
  .filter((p) => p.group === "leader")
  .sort(byOrder)
  .map((p) => ({
    ...withImage(p, "photos/people"),
    teamName: findTeam(p.team, "content/people.json").name,
  }));

// The web master's spot at the end of the Team page
export const webmaster = withImage(webmasterFile, "photos/people");

// Who leads a team: the committee's own members, the web master, or the leaders in people.json
function namesOfLeads(team) {
  if (team.id === "committee") return committee.map((p) => p.name);
  if (team.id === "website") return [webmaster.name];
  return leaders.filter((p) => p.team === team.id).map((p) => p.name);
}

// The teams on the Home page, with the names for their "Led by" lines
export const teamLayers = teams.map((team) => ({ ...team, ledBy: namesOfLeads(team) }));

export const stars = {
  month: starsFile.month,
  people: starsFile.people.map((p) => ({
    ...withImage(p, "photos/stars"),
    teamName: findTeam(p.team, "content/stars.json").name,
  })),
};

const partners = partnersFile.map((p) => withImage(p, "logos", p.logo));

export const mainPartners = partners.filter((p) => p.type === "main");
// A main partner that was also at the AI Expo appears in both places if it is "featured".
export const expoPartners = partners.filter((p) => p.featured);
