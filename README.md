# synced-flow-docs

Starlight documentation workspace for Synced Flow.

## Commands

```bash
npm run dev
npm run build
npm run preview
```

## Source material

Initial content was copied from `../synced-fluid/README.md` and `../synced-fluid/docs/*.md` so we can reshape it into public docs without disturbing the package repo.

Canonical public site target: `https://docs.syncedflow.dev`.

## Discovery build

Use `npm run build` to generate page-specific search and social previews, structured data, public page search, the web manifest and llms.txt. The site origin lives in `site.mjs`. Use absolute local routes for documentation links. Link repository files to their source. Keep question-led introductions and code samples usable without JavaScript.
