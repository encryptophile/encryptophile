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

## Build & content notes (added 2026-11-27)

- Content collections live in `src/content.config.ts` (Astro v7: root-of-src location; `src/content/config.ts` is legacy and build errors). `learn` and `favorites` collections defined with Zod schemas.
- All content (articles, favorite entries) ships with `draft: true` by default. Publish = flip the flag, or the frontmatter filter drops it (once list pages exist).
- Persona: all content authored as "encryptophile" — no personal names, emails, or identity links anywhere in the repo.
- Git author is set per-repo (local config): `encryptophile <63828587+encryptophile@users.noreply.github.com>`. Do not override with a global identity.
- Deploy: manual `npm run build` + rsync of `dist/` to the Cosmos VPS behind the reverse proxy. GitHub Actions auto-deploy is a planned later upgrade.
