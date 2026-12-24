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
