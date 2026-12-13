# Zanubia's website

Personal site built with [Astro](https://astro.build). Static pages, React only where something is interactive (the graph on the home page). Hosted for free on Cloudflare Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321, updates as you edit
npm run build      # production build into dist/
npm run preview    # serve the production build
```

Needs Node 22.23+ (see `.node-version`).

## Where things live

| What | Where |
|---|---|
| Name, tagline, email, links, interests for the graph | `src/data/site.ts` |
| Work and education timeline, skills | `src/data/experience.ts` |
| Blog posts | `src/content/blog/*.md` |
| Projects | `src/content/projects/*.md` |
| Personal "moments" on the About page | `src/content/moments/*.md` |
| Pages | `src/pages/` |
| Colours, fonts, liquid-glass style | `src/styles/global.css` |
| Interactive graph (React + d3-force) | `src/components/islands/KnowledgeGraph.jsx` |
| Home-page full-screen paging (scroll, swipe, keys) | `src/components/Pager.astro`, `Panel.astro` |
| Images, videos, CV | `public/images/`, `public/videos/`, `public/cv.pdf` |

### Write a blog post

Add `src/content/blog/my-post.md`:

```md
---
title: "My post"
description: "One sentence shown on cards and in search results."
date: 2027-01-15
topics: ["Robotics", "Graph theory"]
draft: false   # true = only visible when running locally
---

Your text in Markdown.
```

The file name is the URL (`/blog/my-post/`). Each topic gets its own page and becomes a node in the home-page graph.

### Add a project

Same idea in `src/content/projects/`. Front matter fields: `title`, `summary`, `date`, `status` (`idea` / `in progress` / `done`), `tags`, `color`, `links`, `featured`.

### Background videos

The full-screen sections look for `public/videos/welcome.mp4`, `travel.mp4`, `dancing_robot.mp4` and `bubbles.mp4`. The map, project cards and blog sections also take a video if you add `map.mp4`, `projects-list.mp4` or `blog.mp4`. If a file is missing, a gradient or plain colour is shown instead. Keep each file under 25 MB (Cloudflare Pages limit), ideally 3–8 MB: compress with
`ffmpeg -i in.mp4 -vf scale=1920:-2 -c:v libx264 -crf 28 -preset slow -an out.mp4`.
Videos are committed to git (they are small), so keep each file under a few MB.

## Deploy on Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`.
3. Every push to `main` deploys; every other branch gets a preview URL.
4. Custom domain: Pages project → Custom domains → add the domain (easiest if it's bought on Cloudflare Registrar).

## Before launch

- [ ] Delete the example files in `src/content/` (all start with `example-`).
- [ ] Fill in `src/data/site.ts`, `src/data/experience.ts` and the About page text.
- [ ] Add `public/cv.pdf` and a photo.
- [ ] Set the final domain in `astro.config.mjs` (`site:`).
