# ASCEND website: notes for Claude

This repository is the source of ascendflight.org (Eleventy + Markdown +
Nunjucks + Pagefind, hosted on Cloudflare Pages). Merging to `main` publishes
the live site, so every change goes through a pull request that Mike Walach
(@mwalach76) reviews.

## How changes get made

- Never commit to `main`. Start each change on a new branch from an up-to-date
  `main` (`git fetch upstream && git checkout -b short-name upstream/main` when
  working from a fork).
- Open a pull request against `Altitude-Unknown/ASCEND-Learning-Library` `main`.
  Describe what changed and why, and say how it was checked.
- **Only Mike merges.** Don't merge or approve a pull request, or change
  repository settings, branch rules, or GitHub Actions workflows, unless Mike
  himself asks you to in your session. If a change seems to need a workflow or
  settings change, say so in the pull request instead.
- Never run deploy commands (`wrangler deploy`, Cloudflare dashboards) and
  never add passwords, API keys, or tokens to the repository.
- Keep each pull request to one topic so it is easy to review.

## Before opening a pull request

```sh
npm ci            # once, or after package-lock.json changes
npm test          # build, search index, and link/heading/content checks
```

For page layout or behavior changes, also run the browser tests for the pages
you touched, e.g. `npx playwright test tests/software.spec.js`. Playwright
starts its own server on port 8081 and reuses one already running there; if a
stale `eleventy --serve` holds 8081, the tests hang. Stop your own stale server
or copy `playwright.config.js` with another port.

Look at the changed pages at desktop and phone widths (`npm run preview`,
then http://localhost:8080).

## Writing on the site

- US spelling (color, organize, meter). Quote app and button labels exactly as
  they appear in the app.
- Audience: college student teams, their faculty mentors, and pod leads. Plain
  language; explain terms on first use.
- Regulations and safety facts (FAA Part 107, Part 101, airspace) must come
  from sources actually read (eCFR, FAA orders, AIM). Do not write them from
  memory; cite the source.
- Don't invent specifications, part numbers, prices, or test results. Ask, or
  leave a clear TODO in the pull request description.

## Where things live

- Page content: `content/` (Markdown and `.njk`); site data: `content/_data/*.json`
  (e.g. `software.json` for the Software page, `uasKit.json` for the UAS Team Kit).
- Styles and scripts: `public/assets/`; images for a page go beside its
  other assets under `public/assets/<section>/`.
- Generated output (`_site/`, `_preview/`) is never edited or committed.
- More detail: `README.md`, `docs/EDITING.md`, `docs/CONTENT-WORKFLOW.md`.
