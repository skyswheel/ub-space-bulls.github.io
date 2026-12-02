# Space Bulls website

The website for Space Bulls, the University at Buffalo's Mars rover team. It's built with [Astro](https://astro.build) and styled with the Space Bulls design system.

## Future updates

Things still to do on the site, roughly in order. Tick them off here as they're done.

### New photos
- [ ] An "at work" photo for Chassis and Research. Add it as `workPhoto:` in that team's file in `src/content/teams/`. Confirm that the new science testing photo assigned to Analysis shows that team's work.
- [ ] A main photo for Research (`photo:` in `src/content/teams/research.md`). It shows the starfield until then.
- [ ] A wide, current full-team photo for the About page and, if it fits, the Teams page header.
- [ ] Headshots for team leads, added as `photo:` for each person. Square crops look best.
- [ ] Swap in better shots wherever you have them: build sessions, field tests, competition. Photos go in `public/images/photos/`. Give them the same color touch-up as the rest so they match (see [Photos](#photos)).

### Individual team pages
Publish these one at a time as their content is verified. See the [full team-page content checklist](TEAM_PAGES.md) and [Edit a team](#edit-a-team). For each team file in `src/content/teams/`:
- [ ] Team lead(s): current name and role. Major, year, a public email address, LinkedIn, and a headshot are optional.
- [ ] The "Inside [team]" paragraph, under the `---` at the bottom of the file
- [ ] `skills`: the tools and software the team uses
- [ ] `learn`: three "What you'll learn" cards
- [ ] Subteam summaries and current subteam leads (Electrical, Software, and Chassis)
- [ ] Add each finished team's file name (without `.md`) to `publishedTeamIds` in `src/data/site.ts`, then check its page with `npm run dev`. The build rejects published pages with placeholder content.

### TAURUS, the 2027 rover
- [ ] Add TAURUS to the top of the list in `src/data/rovers.ts` with its year, photos and specs (see [Rovers](#rovers)). LYRA moves to "Past rovers" automatically.
- [ ] Update the Home page header photos in `heroPhotos` in `src/data/site.ts` to show TAURUS.
- [ ] Add a line to `timeline` in `src/data/site.ts` when it's finished or competes.

### Other
- [ ] Sponsorship package PDF: change the battery from 6S to 4S so it matches the website, then replace `public/space-bulls-sponsorship-package.pdf`.
- [ ] Emails for the Chief Engineer (`chief` in `src/data/site.ts`) and division leads (`src/data/divisions.ts`). They stay hidden until filled in.
- [ ] First real news post; this also turns on the News page (see [News](#news)). Delete the three sample drafts.

### Every semester
- [ ] Leadership changes: `chief` in `src/data/site.ts`, `src/data/divisions.ts`, and the leads in each team file
- [ ] Member count and other numbers in `stats` (`src/data/site.ts`)
- [ ] `timeline` and `ahead` (`src/data/site.ts`)
- [ ] New sponsors: `src/data/sponsors.ts` plus logos in `public/images/sponsors/`
- [ ] Meeting rooms, if they change (`meetings` in `src/data/site.ts`)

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

**Team pages are unpublished for now.** Each team can have its own page (`/teams/chassis/`) with its leads, subteams and what you'll learn. Until a team is ready, its links go to its card on `/teams/`. Add the team's ID to `publishedTeamIds` in `src/data/site.ts` when its content is complete. The build checks the published profile for placeholder text, and the Teams menu includes only published pages.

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

### Previewing a fork on GitHub Pages

A fork such as `skyswheel/ub-space-bulls.github.io` has its own preview address: `https://skyswheel.github.io/ub-space-bulls.github.io/`. The build reads `GITHUB_REPOSITORY` in GitHub Actions and adds the repository path for fork previews; the organization site's root URL stays the same.

On a new fork, enable workflows on the fork's **Actions** tab. Then open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Open **Actions → Deploy to GitHub Pages**, run the workflow on `main`, and wait for its deployment job to finish. Later pushes to `main` deploy automatically.

```bash
git add -A
git commit -m "Describe the change"
git push
```

To use a custom domain later (e.g. `ubspacebulls.com`), set it in the repo's Settings → Pages, and change `site` in `astro.config.mjs` to match.
