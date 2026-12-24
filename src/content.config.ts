import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load posts from `content/posts/`. Keep the pattern scoped to `posts/` so
	// other files under `content/` (such as LICENSE.md) aren't loaded as posts.
	loader: glob({ base: './content/posts', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			// Transform string to Date object
			date: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			category: z.string(),
			subcategory: z.string(),
			tags: z.array(z.string()).default([]),
			quote: z.string().optional(),
			heroImage: z.optional(image()),
		}),
});

export const collections = { blog };
