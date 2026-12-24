// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { demoteHeadings } from './src/lib/demote-headings.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://crews.blog',
	integrations: [mdx(), sitemap()],
	markdown: {
		// The design system has no syntax highlighting: code blocks render as
		// <pre><code class="language-…">, and CrewsBlog.initCode() adds the bar.
		syntaxHighlight: false,
		// Posts use # for their sections, but the post title is the page's only h1.
		processor: satteri({ mdastPlugins: [demoteHeadings] }),
	},
});
