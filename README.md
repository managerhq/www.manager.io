# Manager.io website

Static website built with [Eleventy](https://www.11ty.dev/) and Tailwind CSS, deployed to GitHub Pages.

## Commands

```
npm install      # once
npm start        # local preview at http://localhost:8080, rebuilds on change
npm run build    # writes the site to _site/
```

Pushing to `main` builds and deploys the site (`.github/workflows/pages.yml`).

## Where things are

| Path | What it holds |
|---|---|
| `src/*.njk` | One file per page, or per kind of page (`language.njk`, `redirects.njk`) |
| `src/accountants.njk`, `advisors.njk`, `advisor-profile.njk` | Accountant and advisor directories. Their data comes from the ManagerCloud project at `site.cloud` (see below) |
| `src/_includes/` | Layout, header, footer and other shared pieces |
| `src/_data/banners.json` | Country-specific messages, keyed by country and page path |
| `src/_data/countries.json` | Country landing pages (`/en-au/`, `/en-ae/`) listed in the footer; "Global" is the home page |
| `src/_data/languages.json` | Languages; each gets a download page such as `/ar/` |
| `src/_data/translations.json` | Text of the language pages |
| `src/_data/redirects.json` | Old addresses and where they forward to. Old addresses that follow a pattern are handled in `src/404.njk` |
| `content/openapi/*.json` | OpenAPI specs; each is published at `/openapi/{name}.json` and gets a viewer page at `/extend/openapi/{name}/` |
| `public/` | Files copied to the site as they are |
| `eleventy.config.js` | Build configuration and template filters |

## Cloud edition

The cloud edition has its own site, `www.manager.cloud` (the ManagerCloud project), whose address is
`cloud` in `src/_data/site.json`. Pricing, sign-up and the customer portal are there; this site only
links to it. `/cloud-edition/` (`src/cloud-edition.njk`) forwards old links.

The accountant and advisor directories are still here:

- `/accountants/` — the accountants directory, a StoreRocket widget loaded by `public/js/accountants.js`.
- `/advisors/` — the advisor directory, an iframe of `https://advisors.manager.cloud/embed` that posts
  its height to the page so the frame fits its content.
- `/advisors/profile/?username=…` — one advisor's page. `public/js/advisor-profile.js` reads it in the
  browser from the anonymous `GET /api/advisors/*` and `/api/languages` endpoints on manager.cloud,
  which answer with `Access-Control-Allow-Origin: *`. Contacting an advisor needs a signed-in sender,
  so that button leads to manager.cloud.

`www.manager.cloud` redirects its old `/accountants`, `/advisors` and `/advisors/profile` here.

## Guides

The guides have their own site, `guides.manager.io`, whose address is `guides` in `src/_data/site.json`.
This site only links to it. The old `/guides/` and `/guides/{name}/` addresses forward to its home page
(`src/_data/redirects.json` and `src/404.njk`), because the new guides are organised differently.

## Releases

The release notes have their own site, `releases.manager.io`, whose address is `releases` in `src/_data/site.json`.
This site only links to it. The old `/releases/` address forwards there (`src/_data/redirects.json`).

Tailwind runs after each Eleventy build and reads the generated HTML, so any class used in a page is picked up automatically.
