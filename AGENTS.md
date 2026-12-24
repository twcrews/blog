## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Design system

The design system in `design-system/` is the source of truth for the site's look and behavior. It is an npm workspace (`@crews-blog/design-system`) with its own Storybook.

- `design-system/DESIGN.md` is the spec. Follow it for any UI work.
- `design-system/IMPLEMENTING.md` explains how to wire the system into the site's templates.
- `design-system/css/`, `js/`, `fonts/` and `brand/` are the files the site should load. Don't restyle components in templates.
- Run `npm run storybook` from the repository root to browse it at http://localhost:6006.

When changing the system, update `DESIGN.md`, the CSS/JS or tokens, and the matching page in `design-system/examples/` together. `tokens.json` is the source for `css/tokens.css`; change both.

## Site structure

- Templates output the design system's markup and class names and add no styles of their own. The base layout loads its CSS, and `src/scripts/site.ts` starts its scripts.
- The site is static. List pages ship every matching preview, and `src/scripts/lists.ts` applies the query string (filters, sort, `q`, `page`) in the browser.
- Brand files and the Giscus theme are served from `design-system/` by endpoints in `src/pages/`. Don't copy them into `public/`.
- Categories, post types, page size and Giscus settings live in `src/consts.ts`.
