# Space Bulls website

The website for Space Bulls, the University at Buffalo's Mars rover team. It's built with [Astro](https://astro.build) and styled with the Space Bulls design system.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
npm install      # first time only
npm run dev      # open http://localhost:4321
```

The page reloads automatically when you save a file. Run `npm run build` to make the final site in `dist/`.

## Where things are

| To change... | Edit |
|---|---|
| Team facts: email, Discord, socials, meeting place, stats, history, goals, quote | `src/data/site.ts` |
| Chief Engineer card | `chief` in `src/data/site.ts` |
| Divisions and division leads | `src/data/divisions.ts` |
| Teams, subteams and their leads | one file per team in `src/content/teams/` (see below) |
| Sponsor logos | `src/data/sponsors.ts` + images in `public/images/sponsors/` |
| Sponsorship tiers, budget, in-kind list | top of `src/pages/sponsors.astro` |
| Rovers: name, year, photos, specs (see below) | `src/data/rovers.ts` |
| Rover subsystems and problems we're solving | top of `src/pages/rover.astro` |
| Join page steps and FAQ | top of `src/pages/join.astro` |
| News posts | `src/content/news/` (see below) |
| Colors and fonts | `src/styles/space-bulls.css` (the design system — re-copy it from Claude Design rather than editing) |
| Page layout rules (spacing, headings) | `src/styles/global.css` |

## Placeholders

Anything still unknown is written in `[BRACKETS]`, e.g. `[NAME]` or `[Day and time]`. In the local preview (`npm run dev`) these are highlighted in yellow so they're easy to find; on the live site they aren't. Search `src/` for `[` to find every one.

## Photos

Photos live in `public/images/photos/`. Keep each under ~600 KB and at least 1600px wide if it fills the width of the page.

Spots without a photo yet don't show an empty box: team pages simply leave the photo out, and a lead without a headshot shows their initials. To add a headshot, add a `photo:` line to that person (in their team file, `src/data/divisions.ts`, or `chief` in `src/data/site.ts`):

```yaml
photo: "images/people/jane-doe.jpg"
```

The site's photos were color-corrected (white balance, contrast, color) in October 2026; the untouched originals are in `backups/photos-original/` (kept out of git). New photos look most consistent if they get a similar touch-up.

## Rovers

Every rover is one entry in `src/data/rovers.ts`, newest first. The first one is featured at the top of the Rover page with its photo and specs. When there's more than one, older rovers appear under "Past rovers" at the bottom.

To add a new rover, copy the LYRA entry, paste it at the top of the list, and change the year, name, photos and specs.

## Edit a team

Each team is one file in `src/content/teams/`, e.g. `chassis.md`. Teams appear on the Teams page and on the home, About, Join and Rover pages.

**Team pages are switched off for now.** Each team can also have its own page (`/teams/chassis/`) with its leads, subteams and what you'll learn, but those pages still need real content. Until then, team links go to that team's card on the Teams page. To turn them on, set `showTeamPages = true` in `src/data/site.ts`; that also brings back the Teams dropdown in the nav.

```md
---
name: "Chassis"
order: 5                      # position within its division
division: "mechanical"        # systems, science or mechanical; leave out for Operations
summary: "One sentence on what this team builds."
photo: "images/photos/chassis.jpg"   # optional; shown on the team card and behind the page title
leads:                        # team leads; leave out if the division lead runs the team (Science)
  - name: "Jane Doe"
    role: "Team Lead"
    major: "Mechanical Engineering, 2027"   # optional
    email: "janedoe@buffalo.edu"            # optional
    photo: "images/teams/jane-doe.jpg"      # optional
subteams:                     # optional
  - name: "Drivetrain"
    summary: "What this subteam works on."
    leads:
      - name: "John Smith"
        role: "Subteam Lead"
    tags: ["Suspension", "Motors"]           # optional
skills:                       # shown as "Tools and skills" tags
  - "SolidWorks"
learn:                        # the "What you'll learn" cards
  - title: "Design for manufacture"
    body: "One sentence on what members learn and how."
---

Two or three sentences about the team. This shows under "Inside Chassis".
```

Use photos at least 1600px wide for `photo`, since it fills the top of the team page.

To add a team, copy a file and rename it; to remove one, delete its file.

## News

News is hidden until there's a real post: the News page, nav link and home page section only appear once at least one post is published.

1. Make a file in `src/content/news/`, named like `2026-11-15-competition-recap.md`.
2. Start it with:

   ```md
   ---
   title: "Competition recap"
   date: 2026-11-15
   summary: "One sentence shown in the news list."
   author: "Your Name"   # optional
   ---

   Write the post here.
   ```

The three sample posts in that folder have `draft: true`, so they never show. Copy one as a template, or delete them.

## Publishing

The site is live at https://ub-space-bulls.github.io, served by GitHub Pages from the `UB-Space-Bulls/ub-space-bulls.github.io` repo. Every push to `main` rebuilds and republishes it automatically (`.github/workflows/deploy.yml`); it takes a minute or two. Check progress in the repo's **Actions** tab.

```bash
git add -A
git commit -m "Describe the change"
git push
```

To use a custom domain later (e.g. `ubspacebulls.com`), set it in the repo's Settings → Pages, and change `site` in `astro.config.mjs` to match.
