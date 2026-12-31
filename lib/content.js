// The one place where pages get their content. Pages import from here, never from content/ directly.
// Use this file in server components only, so the content isn't sent to the phone twice.
import { existsSync } from "node:fs";
import { join } from "node:path";
import chip from "@/content/chip.json";
import eventsFile from "@/content/events.json";
import faq from "@/content/faq.json";
import honours from "@/content/honours.json";
import leaderOfMonth from "@/content/leader-of-the-month.json";
import momentsFile from "@/content/moments.json";
import partnersFile from "@/content/partners.json";
import people from "@/content/people.json";
import site from "@/content/site.json";
import starsFile from "@/content/stars.json";
import stats from "@/content/stats.json";
import teamsFile from "@/content/teams.json";
import webmasterFile from "@/content/webmaster.json";
import timelineFile from "@/content/timeline.json";
import workshopsFile from "@/content/workshops.json";

export { chip, faq, honours, site, stats };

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

// Sorts by "firstDay" (like 2026-10-01), oldest first. A wrong date stops the build.
function byDay(items, file) {
  for (const { id, firstDay } of items) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(firstDay)) {
      throw new Error(`content/${file}: "${id}" needs a "firstDay" like 2026-10-01`);
    }
  }
  return [...items].sort((a, b) => a.firstDay.localeCompare(b.firstDay));
}

export const teams = [...teamsFile].sort(byOrder);

// Finds a team by its id. A wrong id stops the build, so a typo never reaches the live site.
function findTeam(id, usedBy) {
  const team = teams.find((t) => t.id === id);
  if (!team) throw new Error(`${usedBy}: there is no team with the id "${id}" in content/teams.json`);
  return team;
}

// The teams a new member can choose in the join form
export const joinTeams = teams.filter((t) => t.id !== "committee").map((t) => t.name);

// The join form shows when "open" is true in site.json and it's connected to the Google Form.
// While developing (npm run dev), it also shows before it's connected.
const { open, formId, fields } = site.join;
const connected = Boolean(formId) && Object.values(fields).every((entry) => /^entry\.\d+$/.test(entry));
if (open && !connected) {
  console.warn('The join form isn\'t connected to Google, so /join says that applications are closed. See "join" in content/site.json.');
}
export const joinIsOpen = open && (connected || process.env.NODE_ENV === "development");

// Newest first
export const events = byDay(eventsFile, "events.json")
  .reverse()
  .map((event) => ({
    ...event,
    photos: event.photos.map((p) => withImage(p, "photos/events")),
  }));

// The earlier events on the Events page, newest first
export const timeline = byDay(timelineFile, "timeline.json")
  .reverse()
  .map((event) => withImage(event, "photos/events"));

// Oldest first
const workshops = byDay(workshopsFile, "workshops.json");

// The folders in the workshop box, front to back. shortName is the folder's tab.
const WORKSHOP_CATEGORIES = [
  { name: "AI & programming basics", shortName: "Basics" },
  { name: "Machine learning & data", shortName: "ML & data" },
  { name: "NLP & LLMs", shortName: "NLP & LLMs" },
  { name: "Robotics & hardware", shortName: "Robotics" },
  { name: "Research", shortName: "Research" },
  { name: "Career skills", shortName: "Career" },
];

// A wrong category stops the build, so a workshop never goes missing without anyone noticing.
for (const { title, category } of workshops) {
  if (!WORKSHOP_CATEGORIES.some((c) => c.name === category)) {
    throw new Error(`content/workshops.json: "${title}" has an unknown category "${category}"`);
  }
}

// A category without workshops gets no folder.
export const workshopFolders = WORKSHOP_CATEGORIES.map((category) => ({
  ...category,
  workshops: workshops.filter((w) => w.category === category.name),
})).filter((folder) => folder.workshops.length > 0);

export const moments = momentsFile.map((m) => withImage(m, "photos/moments"));

// The faculty advisor, or undefined if there isn't one in people.json
export const advisor = people
  .filter((p) => p.group === "advisor")
  .map((p) => withImage(p, "photos/people"))[0];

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
    // Only the leader of the month has an "award": { month, reason }
    award: p.name === leaderOfMonth.name ? leaderOfMonth : undefined,
  }))
  // The leader of the month comes first. The others keep their order.
  .sort((a, b) => Boolean(b.award) - Boolean(a.award));

// A typo in the name stops the build. An empty name means there is no leader of the month.
if (leaderOfMonth.name && !leaders.some((p) => p.award)) {
  throw new Error(`content/leader-of-the-month.json: "${leaderOfMonth.name}" isn't a leader in content/people.json`);
}

// The web master's spot at the end of every page
export const webmaster = withImage(webmasterFile, "photos/people");

// Who leads a team: the committee's own members, or the leaders in people.json
function namesOfLeads(team) {
  if (team.id === "committee") return committee.map((p) => p.name);
  return leaders.filter((p) => p.team === team.id).map((p) => p.name);
}

// The teams on the Home page, with the names for their "Led by" lines
export const teamLayers = teams.map((team) => ({ ...team, ledBy: namesOfLeads(team) }));

// The leader of the month is the first card in the stars deck, but only in the same month as the stars.
const awarded = leaders.find((p) => p.award);
const sameMonth = awarded?.award.month === starsFile.month;
if (awarded && !sameMonth) {
  console.warn("The months in leader-of-the-month.json and stars.json are different, so the leader isn't in the stars deck.");
}

export const stars = {
  month: starsFile.month,
  people: [
    ...(sameMonth ? [{ ...awarded, reason: awarded.award.reason, isLeader: true }] : []),
    ...starsFile.people.map((p) => ({
      ...withImage(p, "photos/stars"),
      teamName: findTeam(p.team, "content/stars.json").name,
    })),
  ],
};

// Where a partner can appear on the Partners page. One partner can be in several places.
const PARTNER_PLACES = ["main", "expo", "week"];

const partners = partnersFile.map((p) => {
  // A typo stops the build, so a partner never goes missing without anyone noticing.
  if (!p.showIn?.length || p.showIn.some((place) => !PARTNER_PLACES.includes(place))) {
    throw new Error(`content/partners.json: "${p.name}" needs a "showIn" list with ${PARTNER_PLACES.join(", ")}`);
  }
  return withImage(p, "logos", p.logo);
});

const partnersIn = (place) => partners.filter((p) => p.showIn.includes(place));

export const mainPartners = partnersIn("main");
export const expoPartners = partnersIn("expo");
export const weekPartners = partnersIn("week");
