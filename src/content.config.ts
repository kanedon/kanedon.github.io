import { defineCollection, z } from 'astro:content';

const categoryEnum = z.enum(['life', 'study', 'thinking']);

const baseEntrySchema = {
  title: z.string(),
  date: z.date(),
  category: categoryEnum,
  tags: z.array(z.string()).default([]),
  summary: z.string(),
  draft: z.boolean().default(false),
};

const posts = defineCollection({
  type: 'content',
  schema: z.object(baseEntrySchema),
});

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    ...baseEntrySchema,
    month: z.string().regex(/^\d{4}-\d{2}$/),
    wins: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    next_month_focus: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, reviews };
