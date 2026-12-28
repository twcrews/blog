// Site-wide settings and the content model's fixed lists.

export const SITE_TITLE = 'crews.blog';
export const SITE_DESCRIPTION = 'Writing by Tommy Crews on technology, religion and more.';
export const SITE_URL = 'https://crews.blog';
export const GITHUB_URL = 'https://github.com/twcrews';
/** The author named in each post's structured data. */
export const AUTHOR = { name: 'Tommy Crews', url: `${SITE_URL}/about/` };

/** Previews per page on the homepage and every list page. */
export const PAGE_SIZE = 10;

/**
 * Top-level categories, in nav order. Each slug matches a [data-category] rule and
 * accent token in the design system. To add one, add it here and follow "To add a
 * category" in design-system/DESIGN.md.
 */
export const CATEGORIES = [
	{ name: 'Technology', slug: 'technology' },
	{ name: 'Religion', slug: 'religion' },
	{ name: 'Lifestyle', slug: 'lifestyle' },
	{ name: 'Sports', slug: 'sports' },
	{ name: 'Culture', slug: 'culture' },
	{ name: 'Politics', slug: 'politics' },
] as const;

/** Post types, shown in metadata and browsable at /types/<slug>/. */
export const TYPES = ['Essay', 'Note', 'Review'] as const;

/**
 * Giscus comments (https://giscus.app). Comments stay hidden until categoryId is set:
 * enable Discussions on the repo, install the Giscus app, create a "Comments"
 * discussion category, then copy its id from giscus.app here.
 */
export const GISCUS = {
	repo: 'twcrews/blog',
	repoId: 'R_kgDOJyXgNA',
	category: 'Comments',
	categoryId: 'DIC_kwDOJyXgNM4DOiws',
};
