# crews.blog design system

A quiet, typographic reading experience. Content carries the design. Color is reserved for category accents.

## Principles

These rules apply everywhere on the site, with no exceptions unless stated.

- **No animations.** No transitions, transforms, keyframes, or smooth scrolling.
- **No shadows.** No `box-shadow`, `text-shadow`, or `drop-shadow`.
- **No gradients.** All fills are flat, solid colors.
- **No centered text.** All text is left-aligned.
- **No decorative italics.** Interface text such as the nav, titles, headings, captions, metadata, and buttons is never italic. Two exceptions apply: the dek, and emphasis (`<em>`) inside post content.
- **No eyebrow text.** No small uppercase labels above titles or headings. The one exception is the category path above a title in a post preview, which is set in normal case.

## Typography

Archivo sets titles, headings and all interface text. Source Serif 4 sets the dek and body.

- Set the title in `title`, the dek in `dek`, headings in `heading-2` to `heading-4`, and content in `body`.
- Set nav tabs in `nav-tab`, and captions and metadata in `caption`.
- In post previews, set the title in `preview-title` and the dek in `preview-dek`.
- Below 640px, use the styles ending in `-mobile`. `heading-4` and `caption` keep their size.
- Sizes are in rem at a 16px root. Body text is 18px through `body`; do not change the root size to 18px.
- Cap post body text at `layout-post-max` (58rem) and other text at `layout-content-max`, about 68 characters. Space paragraphs `1.25em` apart with no first-line indent.
- Give headings `2em` above and `0.5em` below.

The font files here cover Latin characters. The site can load the same families from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@200;400;700;900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,700;1,8..60,400;1,8..60,700&display=swap" rel="stylesheet">
```

## Color

Use `color-title` for titles and headings, `color-body` for text, `color-dek` for the dek, and `color-muted` for captions and metadata.

Light mode is white throughout, with regions separated by `color-border`. Dark mode is `color-page-bg` with cards lifted to `color-surface-bg`. On the site, dark mode follows `prefers-color-scheme`.

### Accents

Every post has exactly one accent color, set by its top-level category.

| Category | Accent | Token |
| --- | --- | --- |
| Technology | Azure | `accent-technology` |
| Religion | Violet | `accent-religion` |
| Lifestyle | Gold | `accent-lifestyle` |
| Sports | Red | `accent-sports` |
| Culture | Green | `accent-culture` |
| Politics | Blue | `accent-politics` |

- Set `data-category` on the page root. It sets `color-accent`, the only accent token a post should use.
- Use accents only for borders, dividers and link underlines. Never use them for text or large fills. The one exception is the mobile menu button, whose three bars are `accent-red`, `accent-green` and `accent-azure`.
- Light mode uses pure color-wheel hues where they hold 3:1 against white; the rest are deepened only as far as that needs, keeping their hue. Dark mode uses a softer variant of the same hue, lifted where needed to hold 3:1 against the dark page. Yellow is gold, the one change of hue, since no yellow holds 3:1 on white.
- Every accent is at least 3:1 against its page background in both modes. Keep any new accent to that.
- To add a category, choose an unassigned accent, then add its `accent-<category>` token and one `[data-category]` rule in the stylesheet.

## Post content

Everything inside `.post-body` takes its color from the text tokens and its one accent from `color-accent`.

- Blockquotes get a 4px `color-accent` rule on the left and keep body type. They are not italic.
- Code uses the reader's system monospace. Inline code sits on a `color-hover-bg` fill; code blocks are surfaces with a bar on top: the language on the left, a Copy button on the right (`CrewsBlog.initCode()`). There is no syntax highlighting.
- List markers are `color-muted`. Items are `0.5em` apart.
- Images fill the column at most, with square corners and no frame. Captions are `caption` in `color-muted`, `space-2` below the image.
- A post's `quote` front matter becomes a FeaturedQuote: a large pale opening quote mark over a 1.25rem serif line, after the first paragraph, floated right with the text wrapping around it at 640px and wider. See FeaturedQuote.
- Footnotes collect under the post as "Notes", after a hairline. Their numbers link down to them and back arrows link up. See Footnotes.
- Each heading in a post gets a "#" link to its section. See HeadingLinks.
- After the post and its Notes, "Continue reading" offers three related posts. See RelatedPosts.
- Comments follow the post in a "Comments" section, using Giscus with this system's theme file. See Comments.
- Inline marks (keys, highlights, abbreviations, edits) use only the text tokens and one neutral highlight. See InlineElements.
- Collapsible asides use Details: a surface with a drawn chevron.
- Embedded video, iframes and widgets always get a 1px border and 4px corners. See Embeds.
- Horizontal rules are full-width `color-border` hairlines. The short accent bar appears only in the post header.
- Tables have 1px `color-border` rules between rows and nothing else: no vertical lines, fills or stripes. Headers are Archivo 700 at `caption` size; every cell is left-aligned.
- Lists, quotes, code blocks and tables keep paragraph spacing (`1.25em`). Figures and horizontal rules get `2em` above and below.

## Surfaces and shape

- Corners are `radius` (4px) on cards, surfaces and buttons. Tabs, the overflow menu and the accent divider are square.
- In light mode, separate a surface with a 1px border; in dark mode, use the `color-surface-bg` fill with no border. `color-surface-edge` does both.
- There is no elevation.

## Interaction

- Hovering a nav tab doubles its accent top border from `stroke-accent` to `stroke-accent-hover`, with no shading. Pressing it uses `color-press-bg`.
- On buttons and overflow menu items, hover and pressed states change only the background, to `color-hover-bg` and `color-press-bg`. Inside a surface, use `color-surface-hover-bg` and `color-surface-press-bg`.
- Focus is a 2px solid `color-title` outline with a 2px offset. Never remove it.
- Link underlines go from 1px to 2px on hover.
- Text inputs and selects have a 1px `color-field-border` border, `radius` corners and `layout-control-height` height. See Search and ListControls.

## Layout

- The content column is at most `layout-content-max` wide and left-aligned, inside a gutter of `layout-gutter` on desktop and `layout-gutter-mobile` on mobile. A post's body and notes run wider, to `layout-post-max`: the content column plus the room a margin quote would take (`space-12` and `layout-quote-width`), with the featured quote floated inside it.
- Leave `space-12` between the nav and the title on desktop, and `space-8` on mobile.
- Take every other gap from the spacing scale.
- The homepage opens with a featured post, its hero edge to edge under the nav, then a "Latest" list across every category. See HomePage.
- Category, tag and type pages open with an ArchiveHeader naming what is being browsed and how many posts it holds. A post's type, category and subcategory always link to those pages.
- On the homepage, category pages, tag pages, type pages and search results, list posts as PostPreview blocks inside a content-width `.post-list`, separated by 1px dividers. Put ListControls above the list and Pagination below it, each set off by a 1px divider.
- A post may open with a hero image that spans the full page width, between the nav and the title. It is cropped to 2:1, never framed, and nothing is set on top of it.
- The About page sets a square profile photo beside the title, with icon links to elsewhere below the intro. See AboutPage.
- A list with no results shows an EmptyState in place of the posts: "No posts found", one sentence, and a way out. See EmptyState.
- A not-found page says so plainly and suggests one post, picked at random. See NotFoundPage.
- Every page starts with a hidden "Skip to content" link that appears on the first Tab press. See SkipLink.
- Every page ends with the SiteFooter. On short pages it sits at the bottom of the screen.
- The breakpoint is 640px. Narrower than 640px is mobile: the nav scrolls away, and the category tabs give way to a menu button.

## Wordmark and iconography

The wordmark is plain type: `crews` in Archivo 900 and `.blog` in Archivo 200, both in `color-title`, with no underline.

The site icon is the wordmark's heavy `c` under a red, green and azure strip, like a nav tab's accent border. It is the favicon, the app icon and the basis of the share image, which sets the wordmark under a strip of all six category accents. Each post can have its own share image with its title and category accent; see PostShareImage. The files and the `<head>` tags are in assets under Brand; see SiteIcons.

Printed pages are always light, whatever the reader's theme: the wordmark as a masthead, then the post, with the navigation, footer, comments and other controls left off and each link's address written after it. See Print.

There is no icon set for the interface. Links to other sites use those sites' official marks from Simple Icons (see AboutPage). The interface uses a few drawn icons, all 2px square-ended lines in `color-title`: a magnifying glass (search), left and right arrows (search submit and pagination), a return arrow (footnote back links), a chevron (selects), a small × (removing a filter), a right-pointing chevron (closed Details) and a globe (website links); and two text glyphs: the middle dot (`·`) between metadata items and the small triangle (`▾`) on the More tab. Draw any new icon the same way: 20px, 2px lines, square ends, no fill.

---

# Components

## SiteNav

The bar at the top of every page: the wordmark on the left, category tabs on the right.

```
                        ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
 crews.blog             │ Technology │ Religion │ More ▾ │
────────────────────────┘            └──────────┴────────┴──
                        (active tab opens into the page)
```

```html
<header class="site-nav">
  <a class="site-logo" href="/"><b>crews</b>.blog</a>
  <nav class="site-tabs" aria-label="Categories">
    <a class="site-tab" data-category="technology" aria-current="true" href="/technology">Technology</a>
    <a class="site-tab" data-category="religion" href="/religion">Religion</a>
  </nav>
</header>
<script>CrewsBlog.initNav(document.querySelector(".site-nav"));</script>
```

You provide the links, one `data-category` per tab, and `aria-current` on the tab for the current post's top-level category.

- The bar is full width on `color-page-bg`, with a 1px `color-border` bottom border. Height is `layout-nav-height` on desktop and `layout-nav-height-mobile` on mobile.
- At 640px and wider the bar is sticky. Below that it scrolls away with the page.
- A search icon button follows the last tab. See Search.
- A hidden "Skip to content" link comes before the bar on every page. See SkipLink.
- Below 640px the tabs are hidden and a menu button takes their place. See MobileMenu.
- The sticky bar stays solid. Never add a shadow, blur or transparency.
- `scroll-padding-top` on `html` equals the bar height, so heading anchors do not land underneath it.
- `crews` is weight 900 and `.blog` is weight 200, both in `color-title`. The wordmark links home and is never underlined.
- Each tab fills the bar height and has a 4px top border in its category's accent.
- Every tab, active or not, has 1px `color-border` dividers on its left and right, including More. Neighboring tabs share one divider, so lines never double up.
- The active tab extends 1px down over the bar's bottom border, so it opens into the page. That opening is what marks it as active.
- On hover, an inactive tab's top border doubles to `stroke-accent-hover` (8px). It grows downward at once, with no shading, no transition, and no movement of the label. More does the same in `color-border`. The active tab does not change.
- On press, the tab background becomes `color-press-bg`. - When nothing is active, as on the homepage, leave `aria-current` off.

## OverflowMenu

The More dropdown holds the category tabs that do not fit in the bar, at 640px and wider. Below that, MobileMenu lists every category instead. `CrewsBlog.initNav(nav)` creates it, so you write no markup for it.

- More is always the last tab. Its 4px top border is `color-border`, not an accent.
- The dropdown is a surface, right-aligned under the More tab. It opens and closes with no animation.
- The menu has square corners, like the tabs it drops from.
- The menu has no padding. Items sit flush against its edges and each other, so hover and pressed fills run the full width.
- Each item has a 4px left border in its category's accent.
- If the active category would overflow, it stays in the bar and another category moves into the menu.
- Escape, a click outside, or moving focus away closes the menu.

`initNav` returns `open()`, `close()` and `refit()`. Call `refit()` if you change the tabs after load.

## MobileMenu

Below 640px the category tabs are hidden, and a menu button opens a panel that lists every category. `CrewsBlog.initNav(nav)` builds both from the same tab links, so you write no extra markup.

- The button sits flush at the right edge of the bar and fills its height, with no borders. The nav has no right padding on mobile; the button's `space-4` padding sets its bars in by the same amount as the gutter, and makes the whole corner tappable.
- Its three bars are `accent-red`, `accent-green` and `accent-azure`, top to bottom: each `stroke-burger` (3px) thick, `layout-burger-width` wide, `space-1` apart, with square ends. This keeps the nav's accent colors on small screens. It is the one place accents mark an icon rather than a border.
- The button has the accessible name "Categories". Pressed, it fills with `color-press-bg`.
- Open, the button does not change. The panel drops below the bar's bottom border, which stays unbroken.
- A search field sits at the top of the panel, above the categories. See Search.
- The panel spans the full width on `color-page-bg`, with a 1px `color-border` bottom border, `space-4` padding and no animation.
- Each category is a row with a 4px left border in its accent. The rows sit flush, so the accents stack into one strip of color. Hover and pressed shade the row.
- The current post's category has an 8px (`stroke-accent-hover`) border instead of 4px. Its label does not move.
- Escape, a click outside the nav, or widening the screen past 640px closes the panel.

`initNav` returns `openMobile()` and `closeMobile()`.

## Search

A search field in the nav. `CrewsBlog.initNav(nav)` builds it, so you write no markup. It submits `q` with GET to `/search`; set `data-search-action` on the `.site-nav` to send it elsewhere.

```html
<header class="site-nav" data-search-action="/search">…</header>
```

### Desktop (640px and wider)

- A search icon button sits after the last category, after More when More shows. It is a tab like the others: full bar height, 1px `color-border` dividers shared with its neighbor, and a 4px `color-border` top border that thickens to 8px on hover, like More.
- The icon is a magnifying glass drawn with 2px square-ended lines in `color-title`, 20px square. The button's accessible name is "Search".
- Clicking it drops a panel below the nav, right-aligned under the button, and moves focus into the field. Clicking it again, pressing Escape, or clicking anywhere else closes it; Escape returns focus to the button.
- The panel is a surface with square corners, `layout-search-width` wide, with `space-3` padding and no animation.
- The button stays in the bar when categories move into More.

### Mobile (below 640px)

- The field sits at the top of the MobileMenu panel, above the categories, `space-4` above the first one. It does not take focus when the menu opens, so the keyboard stays down until the reader taps it.

### The field

- `layout-control-height` tall and full width of its container, with `radius` corners and `space-3` side padding.
- Archivo 400 at 1rem in `color-body`, on `color-page-bg`. 1rem keeps phones from zooming in when it takes focus.
- A 1px `color-field-border` border. Unlike `color-border`, it is strong enough to show where to type.
- Placeholder "Search" in `color-muted`. Focus shows the standard 2px `color-title` outline.
- A submit button sits inside the right end of the field: a square as tall as the field's inside, with a right-arrow icon in `color-title` drawn like the magnifying glass (20px, 2px square-ended lines). It has no border; hover and pressed fill it with `color-hover-bg` and `color-press-bg`, rounded to match the field's corners. Its accessible name is "Submit search". Pressing Enter in the field does the same.
- The field keeps room on its right so typed text never runs under the button. The browser's own clear (×) button is hidden.

`initNav` returns `openSearch()` and `closeSearch()`.

## SkipLink

A "Skip to content" link, the first thing in every page, so keyboard and screen-reader users can jump past the nav. It stays hidden until it receives keyboard focus, which is the first Tab press on a page.

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-nav">…</header>
  <main id="main" tabindex="-1">…</main>
  <footer class="site-footer">…</footer>
</body>
```

- Put it before the nav, and give `<main>` the matching `id` and `tabindex="-1"` so focus lands there when it is followed. `<main>` shows no focus outline itself.
- **Focused,** it appears over the top-left of the bar, inside the page gutter: a flat button with a 1px `color-title` border, `radius` corners, `color-page-bg` fill and Archivo 700 at `nav-tab` size, plus the standard 2px focus outline. It appears and disappears at once.
- It never shows to mouse or touch users.

## SiteFooter

The last thing on every page: the wordmark, a few site links and a copyright line, under a 1px divider. On a page shorter than the screen it sits at the bottom of the screen, not right under the content.

```html
<body>
  <header class="site-nav">…</header>
  <main>…</main>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <a class="site-footer-logo" href="/"><b>crews</b>.blog</a>
      <nav class="site-footer-links" aria-label="Site">
        <a href="/about">About</a>
        <a href="/feed.xml">RSS</a>
        <a href="https://github.com/…">GitHub</a>
      </nav>
      <p class="site-footer-note">© 2026 crews.blog</p>
    </div>
  </footer>
</body>
```

You provide the links and the note. Make the footer the last direct child of `<body>`; that is what holds it to the bottom (the body becomes a full-height column whenever it holds a `.site-footer`, and the footer takes the space left over above it). There is no fixed or sticky positioning: on long pages it simply follows the content.

- A 1px `color-border` top border on `color-page-bg`, `space-8` padding and the page gutter (`space-6` and the mobile gutter below 640px). It spans the full width, like the nav.
- **Wordmark** on the left, as in the nav but smaller (1.25rem): `crews` 900 and `.blog` 200, in `color-title`, linking home, never underlined.
- **Links** on the right: Archivo 700 at `nav-tab` size in `color-title`, `space-6` apart. On hover they gain a 1px underline in `color-title`. Accent colors are not used, since the footer belongs to no category. Keep the list short; the categories already live in the nav.
- **Note** on its own line below, `caption` in `color-muted`: the copyright, and anything else as short.
- **Below 640px** everything stacks on the left: wordmark, links, note.

## PostHeader

The title, dek, metadata and accent divider, in that order, at the top of every post. An optional PostHero image can sit above it.

```html
<html data-category="technology">
…
<main class="page">
  <header class="post-header">
    <h1 class="post-title">Title</h1>
    <p class="post-dek">Dek</p>
    <p class="post-meta"><time datetime="2026-12-16">December 16, 2026</time> · <a href="/types/essay">Essay</a> · <a href="/technology">Technology</a> · <a href="/technology/design">Design</a></p>
    <hr class="accent-divider">
  </header>
  <div class="post-body">…</div>
</main>
```

You provide the title, the dek, and the date, type, category and subcategory. Set `data-category` on the page root so the divider and links pick up the accent.

- The dek sits `space-2` below the title, and the metadata `space-4` below the dek.
- The details are the date, then the type, category and subcategory, separated by middle dots (`·`). The type, category and subcategory are links to their pages; they keep `color-muted` and show no underline until hover, when they gain a 1px accent underline.
- The divider is 4rem by 4px in `color-accent`, left-aligned with square corners, `space-6` below the metadata and `space-8` above the body.
- Never put a label above the title. The category belongs in the metadata.

## PostHero

An optional image that spans the full width of the page, between the nav and the post header. The same image is reused, cropped, in post previews.

```html
<header class="site-nav">…</header>
<figure class="post-hero">
  <img src="hero.jpg" alt="" width="2400" height="1200" fetchpriority="high">
  <figcaption>Photo by the author.</figcaption>
</figure>
<main class="page">
  <header class="post-header">…</header>
  …
</main>
```

You provide the image, its alt text and, if you want one, a caption or credit. Leave the whole `<figure>` out when a post has no hero; nothing else changes.

- It runs edge to edge, outside the content column and its gutters, directly under the nav's bottom border.
- Its shape is `layout-hero-ratio` (2:1), up to `layout-hero-max-height` (32rem). On wide screens it crops top and bottom to stay within that height.
- It is cropped, never stretched. To keep a subject in frame, set its focus: `style="--hero-focus: 50% 30%"` on the `<img>` (horizontal, then vertical).
- No border, corners, shadow, overlay or gradient. The title never sits on the image; it follows below, `space-12` away on desktop and `space-8` on mobile, as it would after the nav.
- While it loads, its space holds `color-hover-bg`, so the page does not jump.
- The optional caption is `caption` in `color-muted`, `space-2` below the image, aligned with the content column and never italic. Use it for credits.
- Supply images at least 2400px wide at 2:1, and keep the subject near the middle: previews crop to the same shape, often smaller.
- Use `alt=""` when the image only sets a mood and the title says the rest; describe it when it carries meaning.

## PostBody

The wrapper for post content. It styles paragraphs, headings, links, emphasis and strong text.

Put rendered post HTML inside `<div class="post-body">`. Links use the accent set by `data-category` on the page root.

- Text is capped at `layout-post-max` (58rem), wider than the rest of the page so it can flow around the featured quote.
- Paragraphs are `1.25em` apart with no first-line indent.
- Headings have `2em` above and `0.5em` below.
- Links keep the body color with a 1px underline in `color-accent`, 2px on hover. Never color the link text.
- `<em>` renders in italics. Nothing else in the body is italic.
- Lists, blockquotes, code, figures, horizontal rules and tables each have their own guidelines: List, Blockquote, CodeBlock, Figure, HorizontalRule and Table.

## Blockquote

A quotation set off from the text by a 4px rule in the post's accent. Use a `<blockquote>` inside `.post-body`, with paragraphs inside it.

```html
<blockquote>
  <p>Quoted text.</p>
  <cite>— Source, year</cite>
</blockquote>
```

You provide the quoted text and, if you have one, a source in `<cite>` or `<footer>`.

- The rule is `stroke-accent` in `color-accent`, the same weight as the tab and menu-item borders. The text sits `space-4` from it.
- The quote keeps the body face, size and color. It is not italic: italics are for the dek and `<em>` only.
- The source is set in `caption` and `color-muted`, starting with an em dash. It is never italic, even though browsers italicize `<cite>` by default.
- No quotation-mark ornaments, background fill or larger type. The large quote mark belongs to FeaturedQuote alone, so the two never look alike.

## CodeBlock

Inline code and multi-line code blocks inside `.post-body`. Use `<code>` in a sentence, and `<pre><code>` for a block.

- Code is set in the reader's system monospace (`font-mono`). No web font is loaded for it.
- Inline code is `code-inline` (0.875em) on a `color-hover-bg` fill with `radius` corners. It keeps `color-body`.
- A code block is a surface: a 1px `color-border` border in light mode, the `color-surface-bg` fill in dark mode, `radius` corners and surface padding. It uses `code` (0.875rem, 1.6 line height).
- Long lines scroll sideways inside the block. They never wrap or widen the column.
- There is no syntax highlighting. Accent colors are never used for text.

## Bar

Every code block gets a bar along its top, with the language on the left and a Copy button on the right. Call `CrewsBlog.initCode()` once after the post loads; it wraps each `.post-body pre`, so you write no extra markup. It skips blocks it has already done, so calling it again after adding content is safe.

```html
<pre><code class="language-css">…</code></pre>
```

- The language comes from a `language-…` or `lang-…` class on the `<code>` or `<pre>`, the form most Markdown renderers already write. A `data-lang` attribute on the `<pre>` overrides it, for any name you want shown.
- Common ids get proper names: `cs` and `csharp` show as C#, `js` as JavaScript, `css` as CSS, `sh` as Shell, and so on. An unknown id shows as written. With no language, or `text`, the left side stays empty and the button stays right.
- The language label is Archivo 400 at `caption` size in `color-dek`, in normal case. It lines up with the code text below it.
- The bar is part of the block's surface. A 1px `color-surface-border` divider separates it from the code in both modes: `color-border` in light mode, and a step lighter than the fill in dark mode, where `color-border` would vanish.
- The Copy button is a small flat button: Archivo 700 at `caption` size in `color-title`, `space-1` by `space-2` padding, `radius` corners and a 1px border in the pressed shade. Hover and pressed change only its background, using the surface shades. Nothing moves or fades.
- On click it copies the code exactly as written, without a trailing newline. Its label reads "Copied" for two seconds, then returns to "Copy". If the browser blocks copying, it reads "Press Ctrl+C" instead. Screen readers hear the result through a hidden status message.
- Code never runs under the button, on any screen width.

## List

Bulleted and numbered lists inside `.post-body`. Use plain `<ul>` and `<ol>`; nest them inside an `<li>`.

- Lists sit `1.25em` from the next block, like paragraphs, and indent `1.5em`.
- Items are `0.5em` apart. Nested lists start `0.5em` below their parent item.
- Markers are `color-muted`, so the text leads. Top-level bullets are discs and nested ones are circles. Numbers use Archivo at 0.875em.
- Item text keeps the body face, size and color.

## Figure

An image with an optional caption inside `.post-body`.

```html
<figure>
  <img src="…" alt="What the image shows">
  <figcaption>What to notice. Photo by the author.</figcaption>
</figure>
```

You provide the image, its alt text and, if you want one, the caption and credit.

- Images fill the content column at most and keep their aspect ratio. Corners are square and there is no border, shadow or frame.
- A figure has `2em` above and below, more than a paragraph, so the image gets room.
- The caption is `caption` in `color-muted`, `space-2` below the image, left-aligned and never italic. Put the credit at the end of the caption.
- An image without a caption can go straight in the text without a `<figure>`.

## HorizontalRule

A break between sections of a post. Use a plain `<hr>` inside `.post-body`.

- It is a 1px `color-border` hairline across the full content column, with `2em` above and below.
- It is never in the accent color and never short. The short 4px accent bar belongs to the post header alone.
- Use it for a change of scene or subject that a heading would overstate. Never put one right before or after a heading.

## Table

Tabular data inside `.post-body`. Use a plain `<table>` with a `<thead>` row of `<th>` cells.

```html
<figure>
  <table>
    <thead><tr><th>Column</th><th>Column</th></tr></thead>
    <tbody><tr><td>Cell</td><td>Cell</td></tr></tbody>
  </table>
  <figcaption>What the table shows.</figcaption>
</figure>
```

You provide the header row, the data and, if you want one, a caption.

- Rows are separated by 1px `color-border` rules. There are no vertical lines, cell fills or striped rows.
- Header cells use Archivo 700 at `caption` size in `color-title`. Data cells use the body face at 1rem.
- Every cell is left-aligned, numbers too. Numbers use tabular figures so digits still line up.
- The first column sits flush with the text edge. Columns are `space-6` apart.
- The table is as wide as its content, up to the column. A wider table scrolls sideways inside the column.
- To caption a table, wrap it in a `<figure>` and use `<figcaption>`, styled like an image caption. Don't use `<caption>`.

## FeaturedQuote

The one sentence that captures the heart of a post, from the `quote` front matter, set apart with a large pale opening quote mark. It follows the first paragraph, and at 640px and wider it floats right so the text wraps around it. Either way it leaves the post header alone.

```html
<div class="post-body">
  <aside class="featured-quote" aria-label="Featured quote">
    <p>Every element on a page asks for attention.</p>
  </aside>
  …the rendered post…
</div>
<script>CrewsBlog.initFeaturedQuote();</script>
```

Render the `<aside>` as the first child of `.post-body` when the post has a `quote`, and nothing when it does not. You provide only the quote text, without quotation marks: the mark is drawn for you.

- **Placement.** `CrewsBlog.initFeaturedQuote()` moves it to just after the first paragraph, so your template never has to split the post. At 640px and wider it floats right inside the text column, `layout-quote-width` wide (at most 40% of the column), with `space-12` between it and the text on its left and `space-8` below. The text that follows wraps around it. Below 640px it sits in the column after the first paragraph, with paragraph spacing around it. Without JavaScript it shows at the top of the post body.
- **Mark.** One opening quote mark (“) in Archivo 900 at 9rem, in `color-quote-mark`, above the quote. It is pale on purpose: an ornament, not text, so it follows the no-accent-text rule. It is hidden from screen readers. No closing mark.
- **Quote.** `featured-quote`: Source Serif 4 at 1.25rem in `color-title`, roman, never italic. No accent, rule, border or fill.
- **One per post.** It is not a pull quote you repeat through the text. Ordinary quotations use Blockquote, which never gets a quote mark, so the mark alone tells the two apart.

## Footnotes

Numbered notes collected under the post. Write footnotes in Markdown as usual (`text[^1]` and `[^1]: note`); these styles shape the HTML your Markdown tool already produces. They match GitHub-flavored Markdown, markdown-it, Pandoc and Hugo (Goldmark), so there is no markup to change and no script.

**Links.** Each number in the text links to its note, and each note ends with a back arrow that links to the number. The sticky nav's scroll padding keeps both clear of the bar.

### Reference numbers

- A small superscript in Archivo 700 at 0.7em, in `color-title`, tight against the word or punctuation it follows. It never adds height to its line.
- No underline at rest; on hover it gains a 2px accent underline, like other links. After the reader returns from a note, the number they came from keeps that underline, so they find their place.
- markdown-it wraps numbers in brackets by default (`[1]`). Override its `footnote_caption` rule to print the bare number.

### The notes

- They follow the post, `3em` below the last paragraph, after a 1px `color-border` divider. Any divider or heading your Markdown tool adds is hidden; "Notes" in Archivo 700 at 1.125rem is shown instead (GitHub's hidden "Footnotes" heading is kept for screen readers).
- `footnote`: Source Serif 4 at 0.9375rem, in `color-body`, within the content column.
- Numbers are Archivo 700 in `color-muted`, hanging outside the text. Notes are `0.75em` apart; paragraphs within a note `0.5em`.
- The note the reader just jumped to gets the 4px accent bar, hanging in the gutter beside it, like preview titles. Nothing animates.
- The back link is a drawn return arrow (2px square-ended lines, like the other icons) in `color-muted`, `color-title` on hover. The tool's `↩` text is hidden but its accessible label stays.

## HeadingLinks

A small `#` link beside each heading in a post, so readers can copy a link to one section. `CrewsBlog.initHeadingLinks()` adds them to every `h2`, `h3` and `h4` in `.post-body`; you write no markup.

```html
<script>CrewsBlog.initHeadingLinks();</script>
```

- **Ids.** Most Markdown tools already give headings an id, and those are kept. A heading without one gets an id made from its text ("What stayed" becomes `what-stayed`), with a number added if it repeats.
- **Desktop.** The `#` hangs in the gutter just left of the heading, `space-2` from it, so the heading text never moves. It is hidden until the reader hovers the heading or tabs to the link, and shows while its section is the one in the address bar. Archivo 700 at the heading's size, in `color-muted`; `color-title` on hover. No underline.
- **Touch screens and below 640px.** There is no hover and little gutter, so the `#` follows the heading text, always shown, in `color-muted`.
- **Following one** scrolls the heading into view clear of the sticky nav (`scroll-padding-top`) and puts its address in the bar, ready to copy.
- Each link's accessible name is "Link to section:" and the heading.
- Headings inside Footnotes and the FeaturedQuote get no link.

## InlineElements

The small marks inside a sentence. They use only the text tokens and the body's own size: no accent, no color fills beyond one neutral highlight, and nothing italic (italics stay reserved for the dek and `<em>`).

- **Keys (`<kbd>`).** The system monospace at 0.8125em in `color-title`, in a small box: 1px `color-field-border` border, `radius-tag` corners, the surface fill. A combination is one outer `<kbd>` holding one per key: `<kbd><kbd>Ctrl</kbd>+<kbd>K</kbd></kbd>`.
- **Highlight (`<mark>`).** `color-mark`, a neutral gray, behind `color-title`. Never yellow and never an accent: accents do not fill text.
- **Abbreviation (`<abbr title>`).** A 1px dotted underline in `color-muted`; the title shows on hover. No small caps.
- **Superscript and subscript.** 0.75em, raised or lowered without changing the line height. Footnote numbers keep their own style.
- **Deleted text (`<del>`, `<s>`).** `color-muted` with a 1px line through. Inserted text (`<ins>`) is not underlined, so it never looks like a link.
- **Small print (`<small>`).** 0.875em, same color.
- **Inline quotes (`<q>`).** Curly quotation marks, not italic.
- **Titles of works (`<cite>`), `<dfn>`, `<var>`, `<address>`.** Upright, never italic. Use `<em>` when you want italics.

## Details

A collapsible block inside a post, for asides a reader can skip: a spoiler, a long derivation, a full list. Use plain `<details>` and `<summary>`.

```html
<details>
  <summary>Why 18px body text?</summary>
  <p>It reads comfortably on most screens.</p>
</details>
```

- It is a surface: a 1px `color-border` border in light mode, the `color-surface-bg` fill in dark mode, `radius` corners, paragraph spacing below.
- The summary is Archivo 700 at 1rem in `color-title`, with surface padding, after a drawn chevron (2px square-ended lines): pointing right when closed, down when open. The chevron changes shape; nothing rotates or animates.
- Hover fills the summary with `color-surface-hover-bg`. The whole row is clickable and keyboard-operable.
- Open, a 1px `color-surface-border` line separates the summary from the content. Content keeps body styles, inset by the surface padding.

## Embeds

Video, iframes and third-party widgets inside a post. Every embed has a 1px border and 4px corners, whatever it shows.

```html
<iframe src="https://www.youtube-nocookie.com/embed/…" title="Talk title" loading="lazy" allowfullscreen></iframe>
<video src="clip.mp4" controls poster="clip.jpg"></video>
<div class="embed">…a widget's own markup…</div>
```

- **Frame.** A 1px `color-border` border and `radius` corners, clipped so the content follows the corners. `color-hover-bg` shows while it loads. No shadow.
- **Size.** Full content-column width. Iframes are 16:9 by default; set `style="aspect-ratio: 4 / 3"` (or any ratio) to change it. For an embed with a fixed height, such as a CodePen, add `data-fixed-height` and its `height` attribute is used.
- **Video** keeps its own shape.
- **Widgets** that insert their own markup (a social post, a map): wrap them in `<div class="embed">` to get the same frame.
- **Captions.** Put the embed in a `<figure>` with a `<figcaption>`, as with images. Credit the source there.
- Give every iframe a `title` for screen readers, and `loading="lazy"`.
- Images do not get the frame: they stay borderless, as in Figure and PostHero.

## RelatedPosts

"Continue reading": three posts to read next, at the end of a post, after the post body and its Notes and before Comments. It gives a reader who has finished somewhere to go.

```html
<section class="related" aria-labelledby="related-heading">
  <h2 class="related-heading" id="related-heading">Continue reading</h2>
  <div class="post-list">…three PostPreview blocks…</div>
</section>
```

You provide the three posts. Choose them at build time:

1. Posts sharing the most tags with this one, then posts in the same subcategory, then the same top-level category.
2. Newest first among equals.
3. If fewer than three match, fill with the newest posts from any category.

Never include the current post, and never repeat one.

- **Section.** `3em` below the post, after a 1px `color-border` divider, then "Continue reading" in `heading-2`, `space-6` above the first post: the same shape as Comments, so the end of a post reads as a calm series of sections.
- **Posts.** Ordinary PostPreview blocks, separated by their usual dividers; images show at 640px and wider. Each carries its own category accent.
- Always three: enough to offer a choice, few enough to keep the end of the page short. No pagination, no "more" link.

## Comments

Comments use Giscus (GitHub Discussions), themed to this system. The section sits at the end of a post, after the post body, its Notes and "Continue reading" (RelatedPosts), inside the content column.

```html
<section class="comments" aria-labelledby="comments-heading">
  <h2 class="comments-heading" id="comments-heading">Comments</h2>
  <script src="https://giscus.app/client.js"
    data-repo="OWNER/REPO"
    data-repo-id="…"
    data-category="Comments"
    data-category-id="…"
    data-mapping="pathname"
    data-strict="1"
    data-reactions-enabled="1"
    data-emit-metadata="0"
    data-input-position="bottom"
    data-theme="https://crews.blog/giscus/crews-blog.css"
    data-lang="en"
    data-loading="lazy"
    crossorigin="anonymous"
    async></script>
</section>
```

You provide the repository and category ids from giscus.app, and host the theme file. Everything else above is the recommended setting.

### The section

- `3em` below the post body, after a 1px `color-border` divider, then "Comments" in `heading-2`, `space-6` above the widget. No count, no label above it.
- The widget fills the content column. It loads only when the reader scrolls near it (`data-loading="lazy"`).
- `data-input-position="bottom"`: readers meet the conversation before the box to join it.

**The theme file** (`assets/Giscus/crews-blog.css`)

- Giscus draws comments inside its own frame, so the site's stylesheet cannot reach them. The theme file restyles them with the same values: Archivo for names, buttons and labels; Source Serif 4 for what people write; text in `color-body`; metadata in `color-muted`.
- The frame is transparent so the page shows through. Giscus declares `color-scheme: light dark` inside it, so the site gives `.giscus-frame` the same value: when the two differ, browsers paint an opaque background behind the frame in dark mode.
- Each comment is a surface: white with a 1px `color-border` border in light mode, the `color-surface-bg` fill with no visible border in dark mode, 4px corners, no shadow.
- The box for writing a comment is inset: `color-page-bg` inside the dark-mode surface, white in light mode. Its fill never changes, including on focus; focus shows only the outline.
- Buttons are flat and change only their background on hover and press. The Comment button is the one filled button: `color-title` fill with `color-page-bg` text.
- Links and focus use `color-title`, not GitHub blue: links are underlined, 2px on hover; focus is the site's 2px outline. Accent colors are not used, since the frame does not know the post's category.
- Code in comments has no syntax colors, matching CodeBlock.
- Avatars have 2px corners instead of circles, since nothing on the site is fully round. No transitions or animation anywhere.
- It follows the reader's light or dark setting, as the site does.

### Hosting the theme file

- Copy it to your site, for example at `/giscus/crews-blog.css`, and point `data-theme` at its full URL.
- Giscus fetches it from another domain, so the file must be served with an `Access-Control-Allow-Origin` header that allows `https://giscus.app`. GitHub Pages sends one for every file. On Netlify, Cloudflare Pages or Vercel, add the header for that path.
- After changing the file, bump a query string (`crews-blog.css?v=2`) so readers' browsers fetch the new one.

## Surface

A flat container for cards and the overflow dropdown. Add `class="surface"` to any block element and provide the content.

- **Light mode:** white, separated by a 1px `color-border` border.
- **Dark mode:** filled with `color-surface-bg`, with no visible border.
- Corners are `radius`, and padding is `layout-surface-padding` on desktop and `layout-surface-padding-mobile` on mobile. The overflow menu is the exception: square corners and no padding.
- No shadow, ever.
- Buttons and menu items inside a surface automatically use `color-surface-hover-bg` and `color-surface-press-bg`.

## Button

A flat button with 4px corners. Use `class="button"` on a `<button>`, or on a link that looks like one, and provide the label.

- Hover and pressed change only the background, to `color-hover-bg` and `color-press-bg`.
- Nothing moves, scales or transitions in any state.
- Focus is a 2px solid `color-title` outline with a 2px offset. Never remove it.
- Accents are never used as a button fill.
- At rest the button takes the background it sits on, with a 1px border in the pressed shade, and its label uses the `nav-tab` size and weight.

## PostPreview

A post's entry in a list, for the homepage and category pages: the category path, title, dek and a line of details, with the hero image beside it when the post has one. Put previews inside `.post-list`; a 1px divider separates each from the next.

```html
<div class="post-list">
  <article class="post-preview" data-category="technology">
    <div class="post-preview-text">
      <nav class="post-preview-crumbs" aria-label="Category">
        <a href="/technology">Technology</a>
        <span class="post-preview-sep" aria-hidden="true">/</span>
        <a href="/technology/web">Web</a>
      </nav>
      <h2 class="post-preview-title"><a href="/posts/quiet">Title</a></h2>
      <p class="post-preview-dek">Dek</p>
      <div class="post-preview-meta">
        <span><time datetime="2026-12-16">December 16, 2026</time> · <a href="/types/essay">Essay</a></span>
        <ul class="post-preview-tags" aria-label="Tags">
          <li><a href="/tags/css">css</a></li>
        </ul>
      </div>
    </div>
    <a class="post-preview-image" href="/posts/quiet" tabindex="-1" aria-hidden="true">
      <img src="hero.jpg" alt="">
    </a>
  </article>
</div>
```

You provide the category path from the top level down, the title, the dek, the date, the post type, any tags, and the hero image if the post has one. Set `data-category` to the top-level category.

- **Category path.** Above the title, each level a link, separated by a slash. It is `caption` in `color-muted` and set in normal case: never uppercase, letter-spaced or bold. This is the one place text sits above a title.
- **Accent.** A 4px bar in the top-level category's accent runs beside the title, hanging in the gutter `space-3` to its left (`space-2` below 640px), so the title, dek and details keep one left edge.
- **Title.** `preview-title`: Archivo 900, smaller than a post's title. The whole title is the link; on hover it gains a 2px underline in the accent.
- **Dek.** `preview-dek`: Source Serif 4 italic in `color-dek`, `space-2` below the title. Leave it out if the post has none.
- **Details.** The date and the post type on the left, the type a link to its type page (no underline until hover, then a 1px accent underline), separated by a middle dot, in `caption` and `color-muted`, `space-3` below the dek.
- **Tags.** Small boxes at the right end of the same line, `space-2` apart: `caption` size in `color-dek`, `radius-tag` (2px) corners, 1px by `space-2` padding, a 1px `color-surface-edge` border and the `color-surface-bg` fill (in dark mode the fill carries the shape). Hover and pressed change only the fill, to the surface shades. When the line runs out of room, the tags wrap onto their own line and start at the left edge, under the date. Leave the list out if there are no tags.
- **Links.** Category and type links show no underline until hover, when they gain a 1px accent underline. They never change color.
- **Image.** At 640px and wider, the post's hero sits to the right at `layout-preview-image-width`, cropped to the same 2:1 as the hero, top-aligned with the text. Below 640px previews show no image. With no hero, the text takes the full width. The image is a duplicate link, so it is hidden from screen readers and skipped by Tab.
- **Spacing.** `space-6` above and below each preview. Dividers are 1px `color-border`, between previews only.

## ListControls

Filters and sort for any page that lists post previews: the homepage, category pages, tag pages and search results. It sits above the `.post-list`, at the same width, and ends with a 1px `color-border` divider.

```html
<form class="list-controls" method="get" aria-label="Filter and sort posts">
  <div class="list-controls-row">
    <div class="list-filters">
      <div class="list-control">
        <span class="list-control-label" aria-hidden="true">Type</span>
        <details class="filter-menu">
          <summary>
            <span class="visually-hidden">Type: </span>
            <span class="filter-menu-value">All</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><polyline points="5 8 10 13 15 8"/></svg>
          </summary>
          <div class="filter-panel surface">
            <fieldset>
              <legend class="visually-hidden">Type</legend>
              <label class="filter-option"><input type="checkbox" name="type" value="essay" checked>Essay</label>
              <label class="filter-option"><input type="checkbox" name="type" value="note">Note</label>
            </fieldset>
          </div>
        </details>
      </div>
      …Tag, the same shape…
    </div>
    <div class="list-sort">
      <label class="list-control">
        <span class="list-control-label">Sort</span>
        <span class="select"><select name="sort">…</select><svg>…chevron…</svg></span>
      </label>
    </div>
    <button class="button list-apply" type="submit">Apply</button>
  </div>
  <div class="list-applied">
    <span>12 posts</span>
    <ul aria-label="Applied filters">
      <li><a class="filter-chip" href="?type=note&tag=css" aria-label="Remove filter: Type Essay">Essay <svg>…×…</svg></a></li>
    </ul>
    <a class="list-clear" href="?">Clear all</a>
  </div>
</form>
<script>CrewsBlog.initListControls(document.querySelector(".list-controls"));</script>
```

You provide the options, which are checked, the result count, and a link for each applied filter that reloads the list without it. Filtering and sorting happen on the server: the form is a plain GET that repeats a name for each pick (`?type=essay&type=note&tag=css`), so it works without JavaScript.

- **Filters** sit on the left, **sort** on the right. Offer only filters that narrow the list on that page: Type and Tag on most lists, Category on the homepage and search results. Search results add "Most relevant" as the first sort option.
- **Picking several.** Each filter can hold any number of values. Within one filter they widen the list (Essay or Note); across filters they narrow it (Essay or Note, and tagged css).
- **Filter menus** look like the sort select: `layout-control-height`, Archivo 400 at 1rem in `color-body`, a 1px `color-field-border` border, `radius` corners and the drawn chevron. The button names what is picked: "All", the one value, or "2 selected". Hover fills it with `color-hover-bg`.
- Opening one drops a checklist `space-1` below it, at least as wide as the button: a surface with square corners and no padding, so rows run edge to edge. Each row is a checkbox and its label in Archivo 400 at 1rem, `space-2` by `space-3` padding, with a `color-hover-bg` fill on hover. Checkboxes are the browser's own, tinted `color-title`. A long list scrolls inside the panel after 18rem.
- Only one menu opens at a time. Clicking the button again, clicking anywhere else, or Escape closes it; Escape returns focus to the button. Nothing animates.
- **When the list updates.** Ticking boxes does not reload the page. When a menu closes and its picks changed, the form submits once. The sort select submits as soon as it changes. `CrewsBlog.initListControls(form)` does both and hides the Apply button, which stays for readers without JavaScript.
- **Applied filters** show only when at least one filter is set, `space-4` below the controls: the result count, a removable chip per picked value, then "Clear all". Chips look like tags (2px corners, `color-dek` text, surface fill) with a small ×. Each chip and "Clear all" is a link to the list without that value. "Clear all" shows no underline until hover, when it gains a 1px accent underline. With no filters set, show just the count.
- **Below 640px** the filters and sort stack: one control per row, label on the left, control on the right.

## Pagination

Page links below a post list, after the last preview. A 1px `color-border` divider separates it from the list.

```html
<nav class="pagination" aria-label="Pages">
  <a class="pagination-step pagination-prev" href="?page=1" rel="prev"><svg>…←…</svg>Newer</a>
  <ol>
    <li><a href="?page=1" aria-label="Page 1">1</a></li>
    <li><span aria-current="page" aria-label="Page 2, current page">2</span></li>
    <li><a href="?page=3" aria-label="Page 3">3</a></li>
    <li><span class="pagination-gap" aria-hidden="true">…</span></li>
    <li><a href="?page=8" aria-label="Page 8">8</a></li>
  </ol>
  <span class="pagination-status">Page 2 of 8</span>
  <a class="pagination-step pagination-next" href="?page=3" rel="next">Older<svg>…→…</svg></a>
</nav>
```

You provide the links, keeping the page's filters and sort in each one. Leave the whole nav out when everything fits on one page.

- **Steps.** "Newer" on the left with a left arrow, "Older" pushed to the right end with a right arrow, since lists run newest first. On search results and oldest-first lists, use "Previous" and "Next". The arrows are drawn like the search arrow. On the first or last page the step stays in place, as a `<span>` with `aria-disabled="true"` in `color-muted`, so nothing shifts.
- **Pages.** Always show the first page, the last page, and the pages either side of the current one; replace each run of skipped pages with an ellipsis in `color-muted`.
- **Shape.** Every step and page is a flat button: `layout-control-height` tall, `space-3` side padding, `radius` corners, a 1px border in the pressed shade, Archivo 700 in `color-title`. Hover and pressed change only the background. Nothing moves.
- **Current page.** A `<span>`, not a link, with `aria-current="page"` and a 1px `color-title` border instead of the pale one.
- **Below 640px** the page numbers hide and "Page 2 of 8" in `caption` and `color-muted` takes their place, between the two steps.

## ArchiveHeader

The top of every page that lists posts by one thing: a category or subcategory, a tag, or a type. It names what the reader is browsing and how many posts it holds, nothing more. Below it come ListControls, the PostPreview list and Pagination.

```html
<!-- Category or subcategory page: data-category on the page root -->
<main class="page" data-category="technology">
  <header class="archive-header" data-kind="category">
    <nav class="post-preview-crumbs" aria-label="Category">
      <a href="/technology">Technology</a>
      <span class="post-preview-sep" aria-hidden="true">/</span>
      <a href="/technology/web">Web</a>
    </nav>
    <h1 class="archive-title">CSS</h1>
    <p class="archive-meta">Category · 12 posts</p>
  </header>
  <form class="list-controls">…</form>
  <div class="post-list">…</div>
  <nav class="pagination">…</nav>
</main>

<!-- Tag page -->
<header class="archive-header" data-kind="tag">
  <h1 class="archive-title">typography</h1>
  <p class="archive-meta">Tag · 7 posts</p>
</header>

<!-- Type page -->
<header class="archive-header" data-kind="type">
  <h1 class="archive-title">Essay</h1>
  <p class="archive-meta">Type · 23 posts</p>
</header>
```

You provide the name, the kind and the post count; for categories, the path down from the top level.

- **Title.** The name exactly as it appears on posts (a tag stays lowercase if it is written that way), in `title`: Archivo 900 at 2.5rem, `title-mobile` below 640px. There are no descriptions; if one is added later it goes below the title as a `dek`.
- **Details.** The kind and the count, `caption` in `color-muted`, `space-3` below the title: "Category · 12 posts", "Tag · 1 post". It tells the reader what kind of page this is without a label above the title.
- **Subcategories.** When a category has children, list them under the details line, `space-4` below it: each a link with its post count, `space-6` apart, wrapping as needed. Names are Archivo 700 at `nav-tab` size in `color-title`; counts are Archivo 400 in `color-muted`. On hover a link gains a 2px underline in the category's accent. List only the direct children, in your usual order (most posts first works well), and leave the row out when there are none. No label above it.

```html
<nav class="archive-subcategories" aria-label="Subcategories">
  <ul>
    <li><a href="/technology/web">Web<span class="archive-count">12</span></a></li>
    <li><a href="/technology/tools">Tools<span class="archive-count">7</span></a></li>
  </ul>
</nav>
```

Put it inside the `archive-header`, after `archive-meta`.
- **Category pages** add two things. The path above the title, as in PostPreview: each level a link, `caption` in `color-muted`, normal case (a top-level category has no path). And the 4px accent bar hanging in the gutter beside the title. The nav tab for the top-level category is active, as on its posts.
- **Tag and type pages** belong to no category: no path, no accent bar, no active tab.
- **Search results** use the same header: the query in curly quotes as the title, and "Search · 4 posts" below it.
- **Spacing.** The page starts `space-12` below the nav (`space-8` on mobile), like a post. `space-6` below the header, then ListControls with its divider.
- **ListControls here.** Offer only filters that narrow this page: no Type filter on a type page; Category only on tag and type pages. The count already sits in the header, so the applied row shows only when a filter is set.

## EmptyState

What a list shows when nothing matches: one plain message and a way out. The same block serves search results, filtered lists and any other list that comes up empty. It takes the place of the `.post-list` and Pagination; the page's header and ListControls stay, so the reader can change what they asked for right there.

```html
<section class="empty-state" aria-live="polite">
  <h2 class="empty-state-title">No posts found</h2>
  <p class="empty-state-text">Nothing matches your search and filters. Try different words, or remove a filter or two.</p>
  <ul class="empty-state-actions">
    <li><a class="button" href="?q=quiet+gardens">Clear all filters</a></li>
    <li><a class="button" href="/">Browse the latest posts</a></li>
  </ul>
</section>
```

You provide the message for the case and the links. Keep the title the same everywhere; change only the sentence and the actions:

- **Search and filters:** "Nothing matches your search and filters. Try different words, or remove a filter or two." Actions: Clear all filters, Browse the latest posts.
- **Search only:** "Nothing matches your search. Try different or fewer words." Action: Browse the latest posts.
- **Filters only:** "Nothing matches these filters. Try removing one or two." Actions: Clear all filters, Browse the latest posts.

"Clear all filters" keeps the search and sort and drops every filter. Show it only when a filter is set.

- **Title.** "No posts found" in `heading-3` (Archivo 700 at 1.3125rem) in `color-title`.
- **Sentence.** `body` in `color-body`, `space-2` below the title. Say what happened and one thing to try. Never blame the reader, never apologize, no exclamation marks.
- **Actions.** Flat Buttons `space-3` apart, `space-6` below the sentence. Most useful first.
- **No illustration, icon or color.** The empty column is the picture.
- **Spacing.** `space-8` below the ListControls divider. The page keeps its full height, so the footer still sits at the bottom of the screen.
- `aria-live="polite"` lets screen readers announce the change when filters update the list without a full reload.

## HomePage

The homepage: one featured post, then the latest posts from every category, then pagination. It has no filters and no sort, so it stays calm; those belong on category, tag and search pages.

```html
<header class="site-nav">…no tab is active…</header>
<main>
  <h1 class="visually-hidden">crews.blog</h1>

  <article class="featured-post" data-category="technology">
    <a class="featured-image" href="/posts/quiet" tabindex="-1" aria-hidden="true">
      <img src="hero.jpg" alt="" fetchpriority="high">
    </a>
    <div class="featured-text">
      <nav class="post-preview-crumbs" aria-label="Category">…</nav>
      <h2 class="featured-title"><a href="/posts/quiet">Title</a></h2>
      <p class="featured-dek">Dek</p>
      <div class="post-preview-meta">…date · type, tags…</div>
    </div>
  </article>

  <section class="page home-latest" aria-labelledby="home-latest">
    <h2 class="home-heading" id="home-latest">Latest</h2>
    <div class="post-list">…PostPreview blocks…</div>
    <nav class="pagination" aria-label="Pages">…</nav>
  </section>
</main>
```

You provide the featured post and the newest posts. Pick the featured post by hand, or default to the newest post that has a hero image. Leave it out of the Latest list below so it never shows twice.

### Featured post

- Its hero runs edge to edge directly under the nav, at the same 2:1 crop and height cap as on the post page (PostHero), so following the link feels like opening the same page. It is a duplicate link, hidden from screen readers and skipped by Tab. Unlike previews, it shows on phones too.
- Below it, `space-6` down and inside the content column: the category path, the title, the dek and the details line, all as in PostPreview but at post-page sizes. The title is `title` (Archivo 900, 2.5rem; `title-mobile` below 640px) with the 4px category accent bar hanging in the gutter beside it. The dek is `dek`.
- The title is the link; on hover it gains a 2px underline in the accent.
- With no hero, the text starts `space-12` below the nav (`space-8` on mobile), like a post title.

### Latest

- The featured post has its own `space-12` of bottom padding (`space-8` on mobile), so the space below its tags holds whatever follows. Then a 1px `color-border` divider and the heading "Latest" in `heading-2`, `space-8` below the divider. No label above it, no count.
- Then PostPreview blocks, newest first, from every category; each carries its own accent.
- Then Pagination. Page 2 and on drop the featured post and show only the list, under the same heading.
- The page's own `<h1>` is the site name, hidden visually; the wordmark already shows it.

## AboutPage

Who writes crews.blog: a square profile photo beside the title and a one-line intro, a row of icon links to elsewhere on the web, then ordinary post text. It ends with the SiteFooter like every page.

```html
<main class="page">
  <header class="about-header">
    <img class="profile-photo" src="me.jpg" alt="Portrait of …" width="256" height="256">
    <div>
      <h1 class="post-title">About</h1>
      <p class="post-dek">One line about you.</p>
      <ul class="icon-links" aria-label="Elsewhere">
        <li><a class="icon-button" href="https://…" aria-label="Website" title="Website">…globe…</a></li>
        <li><a class="icon-button" href="https://github.com/…" aria-label="GitHub" title="GitHub">…mark…</a></li>
      </ul>
    </div>
  </header>
  <div class="post-body">…</div>
</main>
```

You provide the photo, the intro, the links and the text. No tab is active in the nav.

- **Photo.** Square, `layout-profile-size` (8rem) beside the title, at the left of the content column; 6rem above it below 640px. Square corners, no border, frame or shadow, like other images; `object-fit: cover` crops any photo to the square. While it loads it holds `color-hover-bg`. Supply it at least 256px square.
- **Title and intro.** `title` and `dek`, as on a post, top-aligned with the photo. No metadata and no accent divider: the page belongs to no category.
- **Icon links.** A row of square flat buttons `space-4` below the intro, `space-2` apart: `layout-control-height` square, a 1px border in the pressed shade, `radius` corners, the icon in `color-title`. Hover and pressed change only the background. Each has an accessible name and a matching tooltip (`aria-label` and `title`).
- **Icons.** The website globe is drawn like the system's other icons (2px square-ended lines). GitHub, X and LinkedIn use their official marks from Simple Icons (CC0), filled in `color-title` at 18px; never redraw or recolor a brand mark. For another network, take its mark from Simple Icons the same way. The SVGs are in assets under Icons.
- **Text.** `post-body`, so headings, links, lists and the rest look as they do in posts. Links take the default accent underline.
- **Below 640px** the photo stacks above the title.

## NotFoundPage

What a reader sees at an address with nothing behind it: a plain title, one sentence, and a post they might like instead, picked at random. The nav and footer stay, so every way onward is still there.

```html
<main class="page not-found">
  <h1 class="post-title">Page not found</h1>
  <p class="post-dek">This page is missing or deleted. Here’s a post you might like instead.</p>
  <div class="post-list" data-random>
    <article class="post-preview" data-category="…">…</article>
    <article class="post-preview" data-category="…">…</article>
    …
  </div>
</main>
<script>CrewsBlog.initRandomPost();</script>
```

You provide a handful of candidate posts as ordinary PostPreview blocks: around 10 to 20, such as the newest posts or ones you would point anyone to. A not-found page is usually one fixed file, so the choice happens in the reader's browser: `CrewsBlog.initRandomPost()` keeps one candidate at random on each visit and removes the rest. Until it runs, and without JavaScript, only the first candidate shows, so the page never flashes a list.

- **Title and message.** `title` and `dek`, as on a post. No metadata, accent divider or category: the page belongs to none, and no nav tab is active.
- **The suggestion.** One PostPreview, exactly as in lists (its image shows at 640px and wider), set off by a 1px `color-border` divider `space-8` below the message. It carries its own category accent.
- Serve it with a 404 status so search engines do not index it.

## SiteIcons

The favicon, app icons and social share image, shown as they appear: in a browser tab, on a home screen and as a link preview. The files and the `<head>` tags to add them are in assets under Brand, with the reasoning behind the mark.

## PostShareImage

The image shown when a link to one post is shared: its category path, title, dek and date, with its category's accent. Posts without one fall back to the site-wide share image (assets, Brand).

### Layout (1200 × 630, light mode only, since share cards do not follow dark mode)

- A 16px strip in the post's accent along the top edge, like a nav tab's border.
- 80px margins. The category path at 26px in Archivo 400, `color-muted`, levels separated by slashes.
- The title in Archivo 900 at 76px, line height 1.08, in black, with a 10px accent bar hanging 32px to its left, as in post previews. Long titles shrink 2px at a time to fit three lines, down to 52px; anything longer is cut off with an ellipsis after three lines. The bar stays.
- The dek 24px below the title in Source Serif 4 italic at 32px, `color-dek`, at most two lines (one when the title takes three). No dek, no gap.
- At the bottom left, 64px up: the wordmark at 36px and the date at 26px in `color-muted`.
- No hero image, photo or second color: the type carries it, as on the site.
- Use each category's light-mode accent. The render script lists them.

### Files

- `og-template.html`: the page that becomes the image. Fill `{{accent}}`, `{{category_path}}`, `{{title}}`, `{{dek}}` and `{{date}}` (escape the text), then screenshot it at 1200 × 630 once `window.ogReady` resolves. It loads Archivo and Source Serif 4 from Google Fonts.
- `render-og.mjs`: a small Node script that does this for every post with Playwright: `node render-og.mjs posts.json public/og`. Run it in your build, or only for new and edited posts.

### On each post

```html
<meta property="og:image" content="https://crews.blog/og/why-i-keep-this-site-quiet.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Why I keep this site quiet">
<meta name="twitter:card" content="summary_large_image">
```

## Print

How pages look on paper. The rules are at the end of the bundle stylesheet, in `@media print`, so nothing extra needs loading.

### What prints

- Always the light theme, on white, whatever the reader's setting. Accent colors print as they are on screen.
- The wordmark at the top as a masthead, then the page itself. The category tabs, search, menu, skip link and site footer are left off.
- On posts: the header, hero image (at most 9cm tall), featured quote, body and notes. Comments, related posts, heading `#` links, the Copy button and the notes' back arrows are left off.
- On list pages: the header and the previews. Filters, sort and pagination are left off.
- Body text at about 11pt, with margins of 2cm top and bottom and 2.2cm at the sides. The text runs the full width of the paper.

### Paper can't be clicked

- Each web link in a post's body is followed by its address in small grey type, outside the link's underline. Links within the site and to notes are not.
- Code wraps instead of scrolling off the edge. Wide tables fill the page width.
- Embedded players don't print. Their address prints in their place as "Embedded: title, address".
- Closed details are opened for printing and closed again afterwards.

### Page breaks

Headings stay with the text after them. Code blocks, figures, quotes, table rows, previews and notes are kept from splitting across pages where they fit. Paragraphs keep at least three lines on each page.

### Setup

The CSS needs nothing. The last two items need one call on every page:

```js
CrewsBlog.initPrint();
```

Without it, everything else still prints; embeds leave a gap, and closed details print closed.

Browsers add the page's address and date in the margins unless the reader turns that off, so the post's address is not printed again.

## Assets: Brand

The site icon set and the default social share image. Copy them to your site's root and add the tags below to every page's `<head>`.

**The icon.** The heavy `c` from the wordmark (Archivo 900, taken from the font's own outlines) under a strip of red, green and azure: a nav tab with its accent border, and the same three colors as the mobile menu button. Square corners, like the tabs.

The icon and share image keep the original bright green (`#00FF00`) in light mode, by choice, even though the site's green accent is deeper for contrast. Everywhere else, use the tokens.

- `favicon.svg`: the browser tab icon. It follows the reader's light or dark setting by itself: white with a black `c` and the light accents, or `#222222` with a `#E5E5E5` `c` and the dark accents.
- `favicon.ico`: a 16, 32 and 48px fallback for older browsers (sent separately; it cannot be stored here).
- `apple-touch-icon.png` (180px), `icon-192.png`, `icon-512.png`: home-screen and app icons, light version, square (phones round the corners themselves).
- `og-image.png`: the 1200 × 630 image shown when a link to the site, or to a post without its own (see PostShareImage), is shared. The wordmark, one line naming the six categories in the dek style, and a strip of all six category accents along the top edge, like the nav's tabs. Light only, since share cards do not follow dark mode.

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#222222" media="(prefers-color-scheme: dark)">
<meta property="og:image" content="https://crews.blog/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
```

`site.webmanifest` lists the two app icons; it is sent with the other files. Never redraw the `c`, recolor the strip or round the icon's corners. If a category is added, the share image's strip gets one more segment in its accent.

## Assets: Icons

Single-ink SVGs, drawn in black: inline them and set `fill: currentColor` (marks) or `stroke: currentColor` (the globe) so they take `color-title`. In an `<img>` they stay black and will not show in dark mode.

- `globe.svg`: the website link. Drawn in the system's line style: 2px square-ended strokes on a 20px grid.
- `github.svg`, `x.svg`, `linkedin.svg`: official marks from Simple Icons (CC0), unchanged. Use them as they are; do not redraw, stretch or recolor them beyond `color-title`.

## Assets: Giscus

`crews-blog.css` is the Giscus theme for this system: copy it to your site and point the Giscus `data-theme` attribute at its full URL. It follows the reader's light or dark setting. See the Comments component for the embed, hosting and the header it needs.
