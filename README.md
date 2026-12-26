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

Change the files in `content/`, not the code. **What's there now is sample content** until the real content is imported.

| File | What it holds |
|---|---|
| `site.json` | Email, year, social links, join form settings. An empty link hides its icon |
| `people.json` | Committee and leaders. `group` is `committee` or `leader`; leaders also need a `team` |
| `webmaster.json` | "Behind the website" on the Team page. The next web master changes the name, bio, photo and `led` list here |
| `teams.json` | The seven teams, one per layer of the chip on Home, so there must be exactly seven. Other files use a team's `id`. Don't type names here: the "Led by" lines come from `people.json` and `webmaster.json` |
| `stars.json` | Stars of the Month. An empty `people` list hides the section |
| `events.json` | Big events, newest first. Each has a `partners` or a `programme` list |
| `honours.json` | Awards. `shortTitle` is the name under the icon, `icon` is `code`, `ribbon` or `calendar`. `raised` marks the largest icon, which shows first |
| `partners.json` | `type` is `main` or `expo`. `featured` shows a partner in the AI Expo grid (we show 8). A main partner that was also at the Expo can be `featured` too |
| `workshops.json` | Workshops, oldest first |
| `moments.json` | Team photos, newest first |
| `faq.json` | `category` is `General`, `Membership`, `Events` or `Technical` |
| `stats.json` | The numbers on Home |
| `chip.json` | The chip section on Home. It needs exactly four modules |

- `photo` and `logo` are file names. Leave them as `""` to show a placeholder. If a file is missing, the build prints a warning and the site shows the placeholder.
- `width` and `height` are the image's size in pixels.
- People are shown by `order`, lowest first.
- A leader or star with a wrong team `id` stops the build and tells you which file to fix.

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
