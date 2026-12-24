// Builds the ListControls filters that can narrow a given set of posts.
import { CATEGORIES, TYPES } from '../consts';
import { type Post, slugify } from './posts';

export interface Filter {
	name: 'type' | 'tag' | 'category';
	label: string;
	options: { value: string; label: string }[];
}

type FilterName = Filter['name'];

/** The named filters, each kept only if it offers at least two choices for these posts. */
export function filtersFor(posts: Post[], names: FilterName[]): Filter[] {
	const build: Record<FilterName, () => Filter> = {
		category: () => ({
			name: 'category',
			label: 'Category',
			options: CATEGORIES.filter((c) => posts.some((p) => p.data.category === c.name)).map((c) => ({
				value: c.slug,
				label: c.name,
			})),
		}),
		type: () => ({
			name: 'type',
			label: 'Type',
			options: TYPES.filter((t) => posts.some((p) => p.data.type === t)).map((t) => ({ value: slugify(t), label: t })),
		}),
		tag: () => {
			const tags = [...new Set(posts.flatMap((p) => p.data.tags))].sort((a, b) => a.localeCompare(b));
			return { name: 'tag', label: 'Tag', options: tags.map((t) => ({ value: slugify(t), label: t })) };
		},
	};
	return names.map((n) => build[n]()).filter((f) => f.options.length > 1);
}
