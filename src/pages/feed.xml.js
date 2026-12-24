import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPosts, plainTitle, postUrl } from '../lib/posts';

export async function GET(context) {
	const posts = await getPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: plainTitle(post.data.title),
			description: post.data.summary,
			pubDate: post.data.date,
			categories: [post.data.category, post.data.subcategory, ...post.data.tags],
			link: postUrl(post),
		})),
	});
}
