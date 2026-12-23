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

## Folders

| Folder | What's inside |
|---|---|
| `app/` | The pages |
| `styles/` | `tokens.css` (colors and fonts) and `globals.css` (shared styles) |
| `public/` | Logos and other files served as they are |
| `.github/` | The automatic checks |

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
