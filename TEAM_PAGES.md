# Team page content checklist

Each team has a draft in `src/content/teams/`. The page layout is built, but no individual team page is published until its content is checked and its ID is added to `publishedTeamIds` in `src/data/site.ts`.

## Needed for every team

- [ ] Confirm the team's name, place in the org chart, summary, and current tools and skills.
- [ ] Provide each current team lead's name and role. Major and year, a public email address, LinkedIn, and a headshot are optional; remove placeholder fields that should not be public.
- [ ] Write two or three sentences for "Inside [team]": what the team owns, what members do regularly, and how it works with other teams.
- [ ] Provide three "What you'll learn" items, each with a short title and one concrete sentence.
- [ ] Review the cover image and any work image. Provide an accurate description for each image used as content. Headshots should be square; a work image should show the work named by its description.
- [ ] Review the finished page at desktop and mobile widths before adding its ID to `publishedTeamIds`.

## Team-specific details

| Team | Existing images | Additional information or image needed |
| --- | --- | --- |
| Electrical | Team cover, soldering work photo | Power Distribution and Communications summaries and current subteam leads. |
| Software | Simulation cover | Algorithms and Embedded Systems summaries and current subteam leads; a real work photo. |
| Research | None | Cover and work photos. |
| Analysis | Assembly cover | Work photo. |
| Manipulation | CAD review cover, CAD image as work photo | Confirm whether the CAD image should remain or be replaced by a real work photo. |
| Chassis | Rover CAD render cover | Drivetrain and Structures summaries and current subteam leads; a real work photo. |
| Operations & Outreach | Meeting cover and workshop work photo | Team lead and co-lead names and roles. |

The current drafts contain eight lead-name placeholders across the seven teams, six subteam-lead placeholders, seven body-copy placeholders, and 21 learning-outcome placeholders. A headshot or public email is not required to publish a page. The build rejects published pages that still contain placeholder text in required content or in optional lead fields left in place.

## Shared facts to confirm

- [ ] Confirm the current Chief Engineer and three division leads in `src/data/site.ts` and `src/data/divisions.ts`.
- [ ] Confirm whether the site-wide "10 subteams" figure is current. The team files currently name six subteams under Electrical, Software, and Chassis.
- [ ] Confirm the current member count, meeting location, and team ordering.
