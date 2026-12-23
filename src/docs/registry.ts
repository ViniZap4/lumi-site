// The docs map: groups, pages and the spec each page summarises. Titles,
// summaries and search keywords live in each language's catalog
// (docs.pages[slug]); slugs are the same in every language. Pages load
// lazily (one chunk per page per language), so the landing never pays
// for the docs.

export type GroupId = 'start' | 'guide' | 'format' | 'host' | 'inside' | 'contribute';

export interface DocPage {
  slug: string;
  /** Specs in the monorepo this page summarises (docs/…). */
  specs: string[];
}

export interface DocGroup {
  id: GroupId;
  pages: DocPage[];
}

export const groups: DocGroup[] = [
  { id: 'start', pages: [{ slug: 'instalar', specs: ['README.md'] }, { slug: 'servidor', specs: ['README.md', 'deploy/README.md'] }] },
  {
    id: 'guide',
    pages: [
      { slug: 'livros', specs: ['docs/SPEC-LIVROS.md', 'docs/SPEC-LIVROS-SERVIDORES.md'] },
      { slug: 'explorador', specs: ['docs/SPEC-PARTE2.md', 'docs/SPEC-KEYMAP.md'] },
      { slug: 'visoes', specs: ['docs/SPEC-PARTE2.md', 'docs/SPEC-KEYMAP.md'] },
      { slug: 'teclado', specs: ['docs/SPEC-KEYMAP.md'] },
      { slug: 'datas', specs: ['docs/SPEC-DATES.md'] },
      { slug: 'modelos', specs: ['docs/SPEC-TEMPLATES.md'] },
      { slug: 'projetos', specs: ['docs/SPEC-PROJECTS-V2.md', 'docs/SPEC-PROJECTS.md', 'docs/SPEC-NAVEGACAO-PROJETOS.md', 'docs/SPEC-PROPRIEDADES.md', 'docs/SPEC-QUADRO-VIVO.md'] },
      { slug: 'colaboracao', specs: ['docs/CRDT-CLIENT-PROTOCOL.md', 'docs/SPEC-LIVROS.md'] },
      { slug: 'temas', specs: ['docs/SPEC-THEMES.md'] },
      { slug: 'ia', specs: ['docs/SPEC-AI.md'] },
      { slug: 'espelhos', specs: ['docs/SPEC-ESPELHO-SELADO.md', 'docs/SPEC-ENTERPRISE.md'] },
      { slug: 'empresas', specs: ['docs/SPEC-ENTERPRISE.md', 'deploy/README.md'] },
    ],
  },
  { id: 'format', pages: [{ slug: 'markdown', specs: ['docs/SPEC-LFM.md'] }, { slug: 'arquivos', specs: ['docs/SPEC-PARTE2.md'] }] },
  {
    id: 'host',
    pages: [
      { slug: 'configuracao', specs: ['server/cmd/lumi-server'] },
      { slug: 'producao', specs: ['deploy/README.md'] },
      { slug: 'admin', specs: ['server/docs/ADMIN.md'] },
    ],
  },
  {
    id: 'inside',
    pages: [
      { slug: 'arquitetura', specs: ['docs/CRDT-CLIENT-PROTOCOL.md', 'SPEC.md'] },
      { slug: 'operacoes', specs: ['docs/SPEC-OPS.md'] },
      { slug: 'api', specs: ['SPEC.md', 'docs/CRDT-CLIENT-PROTOCOL.md'] },
      { slug: 'webhooks', specs: ['docs/SPEC-EVENTS.md', 'docs/INTEGRATION.md'] },
    ],
  },
  { id: 'contribute', pages: [{ slug: 'contribuir', specs: ['CLAUDE.md', 'LICENSE'] }] },
];

export const pages: DocPage[] = groups.flatMap((g) => g.pages);
export const slugs: string[] = pages.map((p) => p.slug);

export function findPage(slug: string): DocPage | undefined {
  return pages.find((p) => p.slug === slug);
}

/** The v2 site's English slugs, so old links keep working (also as
 *  permanent redirects in vercel.json). */
export const legacy: Record<string, string> = {
  'getting-started': 'instalar',
  'user-guide': 'explorador',
  configuration: 'configuracao',
  'note-format': 'markdown',
  faq: 'instalar',
  architecture: 'arquitetura',
  'project-structure': 'contribuir',
  'docker-environment': 'servidor',
  'api-reference': 'api',
  'development-setup': 'contribuir',
  'git-submodules': 'contribuir',
  'coding-standards': 'contribuir',
};

export const REPO = 'https://github.com/ViniZap4/lumi';
export function specUrl(path: string): string {
  if (path.startsWith('server/')) return `https://github.com/ViniZap4/lumi-server/tree/main/${path.slice(7)}`;
  return `${REPO}/blob/main/${path}`;
}
