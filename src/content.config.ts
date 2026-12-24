import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, TYPES } from './consts';

const categoryNames = CATEGORIES.map((c) => c.name) as [string, ...string[]];

const blog = defineCollection({
	// Load posts from `content/posts/`. Keep the pattern scoped to `posts/` so
	// other files under `content/` (such as LICENSE.md) aren't loaded as posts.
	loader: glob({ base: './content/posts', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// The dek: one sentence under the title.
			summary: z.string(),
			// Transform string to Date object
			date: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			type: z.enum(TYPES),
			// Top-level category: one of CATEGORIES in src/consts.ts.
			category: z.enum(categoryNames),
			subcategory: z.string(),
			tags: z.array(z.string()).default([]),
			// Becomes the post's FeaturedQuote.
			quote: z.string().optional(),
			heroImage: z.optional(image()),
			// Alt text for the hero. Leave empty when the image only sets a mood.
			heroAlt: z.string().default(''),
			heroCaption: z.string().optional(),
		}),
});

export const collections = { blog };
