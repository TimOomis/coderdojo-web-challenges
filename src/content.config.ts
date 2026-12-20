// Challenges: one folder per challenge, e.g. src/content/challenges/03-geheime-code/, with
//   nl.md and en.md  the challenge in each language (the folder name is the URL)
//   *.js             optional scripts for interactive parts, listed in `scripts:`
//   *.css            optional stylesheets, listed in `styles:`
//   other files      .json, .html, .txt, .svg: served unchanged at /files/<folder>/<file>
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { devtoolsTabs } from './lib/devtools';

const challenges = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/challenges' }),
  schema: z.object({
    /** Position in the grid: 1, 2, 3, ... */
    number: z.number().int().positive(),
    title: z.string(),
    /** One sentence for the overview. */
    summary: z.string(),
    /** 1 (starter) to 5 (expert), shown as ★☆☆☆☆ to ★★★★★. */
    difficulty: z.number().int().min(1).max(5),
    /** The answer (plain) or its SHA-256 hash (sha256; make one with: npm run hash -- "answer"). */
    answer: z.string(),
    answerCheck: z.enum(['plain', 'sha256']).default('sha256'),
    hints: z.array(z.string()).default([]),
    /** Optional: tile is locked before this date (YYYY-MM-DD), advent-calendar style. */
    //    YAML reads 2026-12-24 as a date, so accept a date or text and turn it into "YYYY-MM-DD".
    opensOn: z.coerce
      .date()
      .transform((date) => date.toISOString().slice(0, 10))
      .optional(),
    /** Optional: scripts in this challenge's folder to load on its page, e.g. ["caesar.js"]. */
    scripts: z.array(z.string().regex(/^[\w-]+\.js$/)).default([]),
    /** Optional: stylesheets in this challenge's folder to load on its page, e.g. ["stijl.css"]. */
    styles: z.array(z.string().regex(/^[\w-]+\.css$/)).default([]),
    /** Optional: the last, big challenge. The home page shows it in a section of its own, after the levels. */
    finale: z.boolean().default(false),
    /** Optional: tabs in the DevTools panel on this page, e.g. [console, elements, edit]. */
    devtools: z.array(z.enum(devtoolsTabs)).optional(),
  }),
});

export const collections = { challenges };
