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
| Software | Simulation cover, meeting work photo | Algorithms and Embedded Systems summaries and current subteam leads. |
| Research | None | Cover and work photos that can be attributed to Research specifically. |
| Analysis | Assembly cover, science testing work photo | Confirm that the science testing photo shows Analysis work. |
| Manipulation | CAD review cover, arm CAD work photo | Confirm the arm work photo shows the current Manipulation team. |
| Chassis | Rover CAD render cover | Drivetrain and Structures summaries and current subteam leads; a real work photo. |
| Operations & Outreach | Meeting cover and workshop work photo | Team lead and co-lead names and roles. |

The current drafts contain eight lead-name placeholders across the seven teams, six subteam-lead placeholders, seven body-copy placeholders, and 21 learning-outcome placeholders. A headshot or public email is not required to publish a page. The build rejects published pages that still contain placeholder text in required content or in optional lead fields left in place.

## Shared facts to confirm

- [ ] Confirm the current Chief Engineer and three division leads in `src/data/site.ts` and `src/data/divisions.ts`.
- [ ] Confirm whether the site-wide "10 subteams" figure is current. The team files currently name six subteams under Electrical, Software, and Chassis.
- [ ] Confirm the current member count, meeting location, and team ordering.

## Photos reviewed from the team archive

The following images came from `Media & Materials.zip`; each is used once in the current site or in a draft team profile. The archive has many similar shots, so these were selected for clear subjects and distinct activities.

| Site image | Original archive file | Use |
| --- | --- | --- |
| `software-meeting-2026.jpg` | `2.3.26 Software Meeting.jpg` | Software draft work photo. |
| `arm-cad-session-2026.jpg` | `Arm/Pictures & Videos/Meeting4 11.23.26.jpg` | Manipulation draft work photo. |
| `science-component-test-2026.jpg` | `Science/Pictures & Videos/Science Testing4 8.23.26.JPG` | Analysis draft work photo; team attribution needs confirmation. |
| `arm-team-2026.jpg` | `Arm/Pictures & Videos/Meeting5 11.23.26.jpg` | About gallery. |
| `science-test-2026.jpg` | `Science/Pictures & Videos/Science Testing3 8.23.26.JPG` | About gallery. |

The wide full-team photo expected Thursday can replace the existing About group photo and can also be considered for the Teams page header after it is reviewed. Aim for at least 1600 px across, with faces clear and space for the header text.
