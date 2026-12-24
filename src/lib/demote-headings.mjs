// A Sätteri Markdown plugin that moves every heading in a post down one level
// (# becomes h2, and so on), so the post title stays the page's only h1. h6 stays h6.
/** @type {import('satteri').MdastPluginDefinition} */
export const demoteHeadings = {
	name: 'demote-headings',
	heading(node, ctx) {
		if (node.depth < 6) ctx.setField(node, 'depth', /** @type {1|2|3|4|5|6} */ (node.depth + 1));
	},
};
