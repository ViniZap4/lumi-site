# lumi-site

The public site for [lumi](https://github.com/ViniZap4/lumi): the landing page and the docs, in pt-BR (at `/`), English (`/en`) and Spanish (`/es`). The apps themselves ship pt-BR and English. Deployed to https://lumi-note.vercel.app by Vercel on every push to `main`.

Built with [Svelte 5](https://svelte.dev) and [Vite](https://vite.dev). No CSS framework: the design tokens and the spring curves are copied from `lumi-web` (`src/styles/tokens.css`), the 73 themes from the shared catalogue (`src/lib/themes-data.ts`, generated from `themes/catalog.json` in `lumi-spec`), and both follow `docs/DESIGN-LANGUAGE.md`.

## Layout

- `src/landing/`: the landing and its live demos (editor with a collaborator, offline merge, j/k explorer, Kanban, canvas, terminal, AI confirmation). They run only when visible (IntersectionObserver), stop at rest and turn off under `prefers-reduced-motion`.
- `src/diagrams/`: inline SVG diagrams, themed through the tokens (architecture, sync, offline and lineage, books, ops, AI, keymap, deploy).
- `src/i18n/`: languages. `locales.ts` maps languages to URL prefixes (doc slugs are the same in every language); `catalogs/<locale>.ts` hold every landing, demo, chrome and diagram string plus each doc page's title, summary and search keywords (`pt-BR.ts` is the source and sets the type the others must match); `catalogs/docs-<locale>.ts` hold the docs-only diagram text; `ui-en.ts` is the apps' English UI shown in the demo mocks on `/en` and `/es`. One catalog loads per visit, before the first render.
- `src/docs/`: the docs. `registry.ts` lists the pages and the spec each one summarises; each page in `pages/<locale>/` loads as its own chunk.
- `build/pages.ts`: at build time, writes one HTML file per route and language with its `lang`, title, description, canonical, `hreflang` alternates, Open Graph locale and JSON-LD baked in (plus modulepreloads for its catalog), and the sitemap with every language.
- `src/lib/release.ts`: the release linked from the download section. Update it with each release; a pre-release tag also shows the last stable one beside it.
- `vercel.json`: static files first (the per-route HTML above), then each language's `index.html` as the fallback; the v2 English slugs redirect permanently.

A new string goes into all three catalogs (`npm run check` fails until it does). A new doc page needs a file in each `pages/<locale>/`, an entry in `registry.ts` and in each catalog's `docs.pages`.

## Dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run check     # svelte-check
npm run build     # dist/
```

When a spec in the monorepo changes, update the docs page that names it in `registry.ts`, in all three languages.

## License

[AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html).
