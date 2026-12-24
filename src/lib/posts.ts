// Helpers for reading posts and building the site's URLs from them.
import { type CollectionEntry, getCollection } from 'astro:content';
import { CATEGORIES } from '../consts';

export type Post = CollectionEntry<'blog'>;
export type Category = (typeof CATEGORIES)[number];

/** Lowercase, hyphen-separated form of a name, for URLs and filter values. */
export function slugify(text: string): string {
	return text
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** A title without Markdown emphasis markers: titles are never italic. */
export function plainTitle(title: string): string {
	return title.replace(/(\*\*|__|\*|_)(.+?)\1/g, '$2');
}

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
	return (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function categoryOf(post: Post): Category {
	return CATEGORIES.find((c) => c.name === post.data.category)!;
}

/** Categories that have at least one post, in nav order. */
export function activeCategories(posts: Post[]): Category[] {
	return CATEGORIES.filter((c) => posts.some((p) => p.data.category === c.name));
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const categoryUrl = (category: Category) => `/${category.slug}/`;
export const subcategoryUrl = (category: Category, subcategory: string) =>
	`/${category.slug}/${slugify(subcategory)}/`;
export const tagUrl = (tag: string) => `/tags/${slugify(tag)}/`;
export const typeUrl = (type: string) => `/types/${slugify(type)}/`;

/** "December 16, 2026". Dates are stored as UTC midnight, so format them in UTC. */
export function formatDate(date: Date): string {
	return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** "2026-12-16", for <time datetime>. */
export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

/** "1 post", "12 posts". */
export function postCount(n: number): string {
	return `${n} ${n === 1 ? 'post' : 'posts'}`;
}

/**
 * Three posts to read next (RelatedPosts): most shared tags first, then the same
 * subcategory, then the same category, newest first among equals. Fills with the
 * newest posts from anywhere if fewer than three match.
 */
export function relatedPosts(post: Post, posts: Post[], count = 3): Post[] {
	const others = posts.filter((p) => p.id !== post.id);
	const score = (p: Post) => {
		const shared = p.data.tags.filter((t) => post.data.tags.includes(t)).length;
		const sameCategory = p.data.category === post.data.category;
		const sameSub = sameCategory && p.data.subcategory === post.data.subcategory;
		return [shared, sameSub ? 1 : 0, sameCategory ? 1 : 0];
	};
	const matching = others
		.map((p) => ({ p, s: score(p) }))
		.filter(({ s }) => s.some((n) => n > 0))
		.sort((a, b) => b.s[0] - a.s[0] || b.s[1] - a.s[1] || b.s[2] - a.s[2] || b.p.data.date.valueOf() - a.p.data.date.valueOf())
		.map(({ p }) => p);
	const picked = matching.slice(0, count);
	for (const p of others) {
		if (picked.length >= count) break;
		if (!picked.includes(p)) picked.push(p);
	}
	return picked;
}

/** Lowercased text a search matches against: title, dek, categories, type, tags and the post itself. */
export function searchText(post: Post): string {
	const d = post.data;
	const body = (post.body ?? '')
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[#>*_`~|-]/g, ' ');
	return [plainTitle(d.title), d.summary, d.category, d.subcategory, d.type, ...d.tags, body]
		.join(' ')
		.replace(/\s+/g, ' ')
		.toLowerCase();
}
