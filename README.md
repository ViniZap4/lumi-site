# lumi-site

The public site for [lumi](https://github.com/ViniZap4/lumi): the landing page and the docs, in pt-BR (the apps' UI language). Deployed to https://lumi-note.vercel.app by Vercel on every push to `main`.

Built with [Svelte 5](https://svelte.dev) and [Vite](https://vite.dev). No CSS framework: the design tokens, the 12 themes and the spring curves are copied from `lumi-web` (`src/styles/tokens.css`, `src/lib/themes.ts`) and follow `docs/DESIGN-LANGUAGE.md`.

## Layout

- `src/landing/`: the landing and its live demos (editor with a collaborator, offline merge, j/k explorer, Kanban, canvas, terminal, AI confirmation). They run only when visible (IntersectionObserver), stop at rest and turn off under `prefers-reduced-motion`.
- `src/diagrams/`: inline SVG diagrams, themed through the tokens (architecture, sync, offline and lineage, books, ops, AI, keymap, deploy).
- `src/docs/`: the docs. `registry.ts` lists the pages, the spec each one summarises and the search keywords; each page in `pages/` loads as its own chunk.
- `src/lib/release.ts`: the release linked from the download section. Update it with each release.
- `vercel.json` rewrites every path to `index.html` (client-side routing: `/` and `/docs/<page>`; old English slugs redirect).

## Dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run check     # svelte-check
npm run build     # dist/
```

When a spec in the monorepo changes, update the docs page that names it in `registry.ts`.
