# colingillette.com

Personal site for Colin Gillette, built with [Astro](https://astro.build) and served from Cloudflare Workers (static assets).

## Develop

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # build to ./dist
npm run preview   # serve ./dist with Wrangler, the way Cloudflare will
```

## Blog posts

Add a Markdown file to `src/content/blog/` with front matter:

```md
---
title: "Post title"
date: 2027-01-15
---
```

Posts are published at `/blog/YYYY/MM/DD/<file-name>`, matching the old Jekyll URLs, and appear in the Atom feed at `/blog/atom.xml`.

## Projects

Add an entry to `src/data/projects.ts`. It shows on `/projects`, and the first three appear on the home page.

## Styles

All styling is in `src/styles/global.css`, written mobile first (base rules are for phones, `min-width` queries add room). Colors are CSS variables at the top, with a dark set that follows the visitor's system setting.

## Deploy

Cloudflare Workers Builds deploys the `colingillette-com` Worker on every push to `master` (build command `npm run build`, deploy command `npx wrangler deploy`). Pushes to other branches build a preview version with its own `*-colingillette-com.colingillette35.workers.dev` URL. `wrangler.jsonc` holds the Worker config.
