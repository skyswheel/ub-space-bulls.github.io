import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    author: z.string().optional(),
    // Drafts never appear on the site. The News page and nav link only show
    // up once at least one post is published.
    draft: z.boolean().default(false),
  }),
});

const person = z.object({
  name: z.string(),
  role: z.string(),
  major: z.string().optional(),
  email: z.string().optional(),
  linkedin: z.string().optional(),
  photo: z.string().optional(),
});

// One file per team in src/content/teams/. The file name becomes the
// page link, e.g. chassis.md → /teams/chassis/. `division` is an id from
// src/data/divisions.ts; division leads live there, team leads live here.
const teams = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teams' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    division: z.enum(['systems', 'science', 'mechanical']).optional(),
    summary: z.string(),
    // Cover photo for the team card and the top of the team page, e.g. "images/photos/chassis.jpg".
    photo: z.string().optional(),
    // Photo of the team working, shown beside "Inside <team>" and on the team
    // card when there's no cover photo, e.g. "images/photos/electrical-soldering.jpg".
    workPhoto: z.string().optional(),
    workPhotoAlt: z.string().optional(),
    leads: z.array(person).default([]),
    subteams: z
      .array(
        z.object({
          name: z.string(),
          summary: z.string(),
          leads: z.array(person).default([]),
          tags: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    skills: z.array(z.string()).default([]),
    learn: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  }),
});

export const collections = { news, teams };
