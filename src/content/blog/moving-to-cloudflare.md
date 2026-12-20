---
title: "Moving to Cloudflare"
date: 2026-12-20
description: "Why I moved this site off GitHub Pages, and what changed along the way: DNS, email, a rebuild in Astro, and a redesign."
---

For years this site was a Jekyll project on GitHub Pages. That setup did exactly what I asked of it: serve a few static pages for free. The problem is that "a few static pages" is all it will ever do. If I want a contact form, a database, or anything that runs code on a server, GitHub Pages is a dead end.

I didn't have a specific project in mind, and I didn't want to spend much on the site at this time. Cloudflare's free plan covers DNS, hosting, email forwarding, and a serverless database, which made it an easy choice.

As with my [URL Shortener](/blog/2026/10/10/url-shortener), I leaned on an AI agent for most of the legwork and spent my time steering and reviewing. Every change went through a pull request that I read before merging, but this was a great excuse to continue learning how to utilize an agent the way the rest of the world spent 2026 doing.

## Step 1: DNS

The domain is still registered at Squarespace, and it's staying there for now. What moved is DNS. I added colingillette.com to Cloudflare, copied over the existing records, and pointed the nameservers at Cloudflare from the Squarespace dashboard. Within a few hours the zone was active and the old site was loading through Cloudflare without anyone noticing a difference, which is exactly what you want from a DNS change.

## Step 2: Email

I don't need a real mailbox for this domain. Forwarding to my personal inbox is plenty. Squarespace had been handling that through Mailgun, and moving the nameservers put that at risk, so email was the next thing to move. Cloudflare Email Routing replaced it in a few minutes: one rule sends forms@colingillette.com to my inbox, and I deleted the old Mailgun records so nothing competes with it.

## Step 3: Rebuilding in Astro

This was the biggest change. I rebuilt the site in [Astro](https://astro.build), which still produces plain static pages, but leaves the door open to server-side code later without starting over.

A few details I cared about:

- **Old links still work.** Posts keep the same `/blog/YYYY/MM/DD/title` URLs that Jekyll used, and the Atom feed is still at `/blog/atom.xml`.
- **Writing a post is still just Markdown.** I drop a file in a folder with a title and a date, and that's it.
- **Deploys happen on their own.** The site runs on a Cloudflare Worker connected to the GitHub repo. Every push to `master` builds and deploys the site, and every other branch gets its own preview URL, so I can see a change live before I merge it.

Once the Worker was serving colingillette.com, I removed the GitHub Pages records and renamed the repo from `colingillette.github.io` to `colingillette.com`, which also turned GitHub Pages off for good.

## Step 4: A redesign

With the plumbing sorted, I finally gave the site a fresh coat of paint. The goals were simple:

- **Mobile first.** Most people who visit a personal site are on their phone, so the layout starts there and grows for larger screens.
- **Clean and readable.** A simple editorial look that gets out of the way of the writing.
- **Dark mode** that follows your device's setting.
- **A Projects page** that collects the things I've built in one place.

I kept the blue links and pulled the purple from the "G" logo as an accent color, so it still feels like my site.

## What's next

The obvious next step is a database. Cloudflare's D1 is a small SQLite database that plugs straight into a Worker, and a contact form is a good first excuse to try it. Beyond that, the point of this whole move was to stop being limited by where the site lives, so the next project gets to decide.

If you've got thoughts, send them to [forms@colingillette.com](mailto:forms@colingillette.com). Now I know the email works.
