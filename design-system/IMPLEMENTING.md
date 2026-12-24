# Implementing the crews.blog design system

A guide for wiring this system into the site's templates, written so a person or a coding agent can follow it without having seen the design system itself.

## What to read

1. `DESIGN.md`: the rules. Principles first, then each component: what it is, its markup, and what you provide.
2. `examples/`: one working page per component, using the real CSS and JS. When DESIGN.md and an example seem to disagree, the example shows what was tested. Open them in a browser to see the intended result.
3. `README.md`: the files and the tags to add.

## Rules that are easy to break

The stylesheet does the visual work. Templates should output the documented markup and class names and add no styling of their own. Especially:

- No animations, shadows, gradients, centered text, eyebrow labels or decorative italics.
- Accent colors are for borders, dividers and underlines, never text. Set the accent once with `data-category` on the page root, never per element (except post previews and nav tabs, which carry their own).
- One breakpoint, 640px. Don't add others.
- Backgrounds are pure white in light mode.

## Page skeleton

Every page has the same frame. The skip link, nav, main and footer are direct children of `<body>`; this is what keeps the footer at the bottom of short pages.

```html
<!doctype html>
<html lang="en" data-category="technology">  <!-- top-level category of the post or list, if any -->
<head>
  …favicon, manifest and share tags (DESIGN.md: Assets: Brand, PostShareImage)…
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/crews-blog.css">
  <script src="/js/crews-blog.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-nav">…</header>              <!-- SiteNav -->
  <main id="main" tabindex="-1">…</main>
  <footer class="site-footer">…</footer>           <!-- SiteFooter -->
  <script>
    document.addEventListener("DOMContentLoaded", function () {
      CrewsBlog.initNav(document.querySelector(".site-nav"));
      CrewsBlog.initPrint();
      // plus the page's own calls, below
    });
  </script>
</body>
</html>
```

The overflow menu, mobile menu and search panel are built by `initNav` from the nav's tabs. Don't write markup for them.

## Pages and what each needs

| Page | Components | Extra script calls |
| --- | --- | --- |
| Post | PostHeader, PostHero (if any), PostBody with FeaturedQuote (if `quote` is set), Footnotes, RelatedPosts, Comments | `initCode()`, `initHeadingLinks()`, `initFeaturedQuote()` |
| Home | HomePage: a featured post, then the latest posts | none |
| Category, subcategory, tag, type | ArchiveHeader, ListControls, PostPreview list, Pagination, EmptyState when nothing matches | `initListControls(el)` |
| Search results | ArchiveHeader (search), ListControls, PostPreview list, Pagination, EmptyState | `initListControls(el)` |
| About | AboutPage | none |
| Not found (404) | NotFoundPage | `initRandomPost()` |

Every script call is safe on pages that lack the component. Calling all of them everywhere is fine.

## Content the templates need

From each post's front matter or the content system:

- Title, dek, date, type, tags.
- Category path, top level first (for example Technology / Web / CSS). The top level sets `data-category`.
- `quote` (optional): becomes the FeaturedQuote.
- Hero image (optional), with alt text and an optional focus point (`--hero-focus`; see PostHero).

From Markdown rendering:

- Code blocks as `<pre><code class="language-…">`. Most renderers already do this; the language label comes from that class.
- Footnotes in the GFM, markdown-it, Pandoc or Hugo format. All four are styled; don't restyle them.
- Headings don't need ids; `initHeadingLinks` adds them.

## What the server or build must do

The system styles these but can't do them:

- **Search.** The nav's search submits `GET /search?q=…` (change it with `data-search-action` on `.site-nav`).
- **Filters and sort.** List controls submit `GET` with repeated `type` and `tag` params (`?type=essay&type=note&tag=css`) and `sort`. Apply them and re-render the list with the boxes checked.
- **Pagination.** Links are `?page=N`; keep the current filters in them.
- **Related posts.** Choose three: see the order in RelatedPosts.
- **Not found.** Render several candidate previews inside `data-random`; the script keeps one.
- **Comments.** Configure Giscus with your repo and category ids, and serve `giscus/crews-blog.css` from the site; see Comments.
- **Share images.** Optionally run `og/render-og.mjs` at build; see PostShareImage.

## Suggested order

1. Copy the files and add the skeleton to the base layout. Check the nav: tabs, overflow, search, and the mobile menu below 640px.
2. Post page. Compare it against `examples/PostHeader.html`, `PostBody.html`, `CodeBlock.html` and `Footnotes.html`.
3. List pages: previews, controls, pagination, empty state.
4. Home, About, 404.
5. Head tags, Giscus, share images.

## Checking the work

For each page type, compare against the matching example in light mode, dark mode (system setting), at 375px wide, and in print preview. Run keyboard-only once: the skip link, the nav, the menus and the Copy buttons should all work, with a visible focus ring.
