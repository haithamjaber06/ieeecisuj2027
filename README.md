# IEEE CIS UJ website

The website of IEEE CIS UJ, the IEEE Computational Intelligence Society student chapter at the University of Jordan. It is built with Next.js and exported as plain HTML files.

## Set up

1. Install [Node.js](https://nodejs.org) (the version is in `.nvmrc`) and Git.
2. Clone this repo and open its folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on your computer while you edit |
| `npm run lint` | Looks for code mistakes |
| `npm run build` | Builds the final site into `out/` |
| `npm run lighthouse` | Tests speed, accessibility and SEO on `out/` (run the build first; needs Chrome) |

On Windows, a local build of the site shows a few 404 messages for `__PAGE__.txt` files in the browser console. It is a Next.js quirk on Windows only, and the live site is not affected.

## Folders

| Folder | What's inside |
|---|---|
| `app/` | The pages |
| `components/` | The parts pages are made of, one folder each |
| `content/` | All the text and people on the site |
| `hooks/` | Shared behaviour, such as knowing when something is on screen |
| `lib/` | Loads the content for the pages |
| `styles/` | `tokens.css` (colors and fonts) and `globals.css` (shared styles) |
| `public/` | Logos and other files served as they are |
| `.github/` | The automatic checks |

## Edit the content

Change the files in `content/`, not the code. An empty section hides itself.

| File | What it holds |
|---|---|
| `site.json` | Email, year, social links, join form settings (see "The join form"). An empty link hides its icon |
| `people.json` | The advisor, committee and leaders. `group` is `advisor` (one person), `committee` or `leader`; leaders also need a `team` |
| `webmaster.json` | "Behind the website" at the end of every page. The next web master changes the name, bio, photo and `led` list here |
| `teams.json` | The eight teams, one per layer of the chip on Home, so there must be exactly eight. Other files use a team's `id`. Don't type names here: the "Led by" lines come from `people.json` |
| `stars.json` | Stars of the Month, on Home and Team. An empty `people` list hides the section |
| `leader-of-the-month.json` | The leader whose card comes first and stands out on Team. They are also the first card in the Stars of the Month deck, if `month` is the same as in `stars.json`. `name` must match a leader in `people.json`. Set `name` to `""` if there is none |
| `events.json` | Big events. Each has a `partners` or a `programme` list. An optional `highlight` (`label`, `title`, `text`, `points`) shows a big part of the event above the photos, like the AI Research Contest. `homePhoto` is the photo on Home, one of the event's own `photos`; without it, Home shows the first one |
| `honours.json` | Awards. `shortTitle` is the name under the icon, `icon` is `code`, `ribbon` or `calendar`. `raised` marks the largest icon, which shows first |
| `partners.json` | `showIn` lists where a partner appears: `main` (a card, which also needs `category` and `text`), `expo` and `week` (the logo grids). A partner can be in several. The grids show every partner and grow by themselves |
| `timeline.json` | "Earlier events" on the Events page, with one photo each (in `public/photos/events/`) |
| `workshops.json` | Workshops. `category` picks the folder. The categories are listed in `lib/content.js`, and a wrong one stops the build |
| `moments.json` | Team photos, newest first. `date` is only for sorting and isn't shown |
| `faq.json` | `category` is `General`, `Membership`, `Events` or `Technical` |
| `stats.json` | The numbers on Home |
| `chip.json` | The chip section on Home. It needs exactly four modules |

- `photo` and `logo` are file names. Leave them as `""` to show a placeholder. If a file is missing, the build prints a warning and the site shows the placeholder.
- `width` and `height` are the image's size in pixels.
- **New photos:** save them as WebP in `public/photos/`, in the folder below, with a lowercase name and hyphens (`ai-expo-1.webp`). Never add the originals, because this repo is public and phone photos can hold their GPS location.

| Folder | Used for | Longest side | Largest file |
|---|---|---|---|
| `people/` | Committee | 1280 px, 16:10 | 150 KB |
| `people/` | Leaders | 900 px, 4:5 | 80 KB |
| `stars/` | Stars of the Month | 900 px, 4:5 | 80 KB |
| `events/` | Events and the timeline | 1400 px | 200 KB |
| `moments/` | Team moments | 1600 px, 16:9 | 250 KB |

- If a face is cut off, add `"focus": "50% 0%"` next to `photo` to keep the top of the photo (`50% 100%` keeps the bottom).
- Committee and leader photos have a see-through background, and the site puts a light one behind them.
- People are shown by `order`, lowest first.
- Events and workshops are sorted by `firstDay` (like `2026-10-01`). It isn't shown on the site; `date` is.
- A leader or star with a wrong team `id` stops the build and tells you which file to fix.

## The join form

The form on `/join`, and under the badge on the Team page, sends its answers to the Google Form "Website: Join applications", and they arrive in the "Join applications" Sheet.

- **Open or close applications:** set `join.open` in `content/site.json` to `true` or `false`. When closed, both places say so and show the social links.
- **Checks:** Google can't tell our page when it refuses an answer, so `components/JoinForm/rules.js` checks every answer first. In the Google Form, keep every question as optional plain text, with no sign-in. Otherwise answers can get lost without anyone noticing.
- **Questions:** don't delete questions from the Google Form. Each one has a number (like `entry.123`) saved under `join.fields`.
- **After any change,** send a test application and check that it reaches the Sheet.

## Make a change

1. Create a branch: `git checkout -b feat/my-change`.
2. Commit, push and open a pull request.
3. Wait for the `checks` test to pass, then merge.

Never push straight to `main`. When you add a page, add its address to `lighthouserc.json` so it is tested too.

**Lowest Lighthouse scores allowed:** Performance 90, Accessibility 95, Best Practices 90, SEO 90. If a score is too low, fix the cause. Don't lower the limit.

## Deployment

The site is hosted on Cloudflare Pages.

- Build command: `npm run build`
- Output folder: `out`
- Settings for the host are in `public/_headers`. **Before launch, remove the `noindex` lines there**, or Google won't list the site.
