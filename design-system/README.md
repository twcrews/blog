# crews.blog design system files

`DESIGN.md` is the full spec: principles, tokens and every component, with markup. It replaces the earlier DESIGN.md. Start with `IMPLEMENTING.md` to put it into your site.

## Wiring it up

Copy the folders into your site's static files, then on every page:

```html
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="/css/crews-blog.css">
<script src="/js/crews-blog.js" defer></script>
```

After the script loads, start what each page uses (all are safe to call on any page):

```js
CrewsBlog.initNav(document.querySelector(".site-nav"));
CrewsBlog.initCode();
CrewsBlog.initHeadingLinks();
CrewsBlog.initFeaturedQuote();
CrewsBlog.initListControls(document.querySelector(".list-controls"));
CrewsBlog.initRandomPost();
CrewsBlog.initPrint();
```

## What's here

- `css/tokens.css`: colors (light, dark by system setting, or forced with `data-theme` on `<html>`), spacing, layout, strokes and fonts, compiled from `tokens.json`. Expects the fonts at `/fonts/`; change the `url()`s if they live elsewhere.
- `css/crews-blog.css`, `js/crews-blog.js`: every component, plus print styles. No dependencies.
- `tokens.json`: the source for `tokens.css`. If you change a token, change it here and recompile, or edit both.
- `fonts/`: Archivo and Source Serif 4 (Latin), both under the SIL Open Font License.
- `brand/`: favicon, app icons, web manifest and the site-wide share image. The `<head>` tags are in DESIGN.md under SiteIcons.
- `icons/`: GitHub, X, LinkedIn and globe icons for the About page (Simple Icons, CC0).
- `giscus/crews-blog.css`: the comments theme. Giscus loads it by URL, so it must be served from your site.
- `og/`: the per-post share image template and its render script. See PostShareImage in DESIGN.md.
- `examples/`: one working page per component, using the files above. Open any in a browser.
- `IMPLEMENTING.md`: how to wire it all into your templates: the page skeleton, which components and script calls each page needs, and what your server or build must handle.
