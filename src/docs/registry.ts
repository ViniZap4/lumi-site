// The docs map: groups, pages, the spec each page summarises, and the
// words the search box matches. Pages load lazily (one chunk each), so
// the landing never pays for the docs.

export interface DocPage {
  slug: string;
  title: string;
  summary: string;
  /** Specs in the monorepo this page summarises (docs/…). */
  specs: string[];
  keywords: string;
}

export interface DocGroup {
  label: string;
  pages: DocPage[];
}

export const groups: DocGroup[] = [
  {
    label: 'Começar',
    pages: [
      { slug: 'instalar', title: 'Instalar os apps', summary: 'Mac, terminal e web: baixar, abrir, entrar numa conta.', specs: ['README.md'], keywords: 'download dmg tui baixar macos linux windows login entrar xattr notarizado' },
      { slug: 'servidor', title: 'Hospedar o servidor', summary: 'Docker Compose em cinco minutos: Postgres, servidor e web.', specs: ['README.md', 'deploy/README.md'], keywords: 'docker compose self-host servidor instalar postgres admin primeiro acesso convite' },
    ],
  },
  {
    label: 'Guia',
    pages: [
      { slug: 'livros', title: 'Livros e contas', summary: 'Contas por servidor, livros locais e ligados, status de sincronização.', specs: ['docs/SPEC-LIVROS.md'], keywords: 'livro vault conta account servidor local ligado status sincronizando offline books.yaml accounts.yaml device link' },
      { slug: 'explorador', title: 'Explorador e painéis', summary: 'O explorador flutuante, divisões, links, prévia ao passar o mouse.', specs: ['docs/SPEC-PARTE2.md', 'docs/SPEC-KEYMAP.md'], keywords: 'explorador explorer yazi miller divisão split painel pane zoom hover link gf livros cruzados início' },
      { slug: 'visoes', title: 'Visões: Kanban, Canvas, tabelas', summary: 'Leitura, ao vivo e fonte; quadros Kanban, JSON Canvas e tabelas editáveis.', specs: ['docs/SPEC-PARTE2.md', 'docs/SPEC-KEYMAP.md'], keywords: 'kanban quadro canvas tabela table leitura live source fonte cartão card nó node' },
      { slug: 'teclado', title: 'Teclado', summary: 'Um mapa para web, Mac e terminal: líder Space, dicas, which-key.', specs: ['docs/SPEC-KEYMAP.md'], keywords: 'teclado atalhos keymap vim space líder leader dicas hint which-key paleta comandos' },
      { slug: 'datas', title: 'Datas, agenda e calendário', summary: 'Tokens de data, repetição, notas diárias, lembretes e o feed ICS.', specs: ['docs/SPEC-DATES.md'], keywords: 'datas agenda calendário prazo lembrete repetir recorrência diário daily ics webcal lpc' },
      { slug: 'modelos', title: 'Modelos e pastas', summary: 'A pasta Modelos, placeholders, regras por pasta e tarefa → nota.', specs: ['docs/SPEC-TEMPLATES.md'], keywords: 'modelos templates placeholders pasta regras promover tarefa' },
      { slug: 'projetos', title: 'Projetos e tarefas', summary: 'Projetos em markdown: backlog, sprints, marcos, épicos, issues e status.', specs: ['docs/SPEC-PROJECTS.md'], keywords: 'projeto backlog sprint marco milestone épico epic issue roadmap velocidade status tarefa' },
      { slug: 'colaboracao', title: 'Colaboração e offline', summary: 'Edição ao vivo, presença, réplicas offline e conflitos.', specs: ['docs/CRDT-CLIENT-PROTOCOL.md', 'docs/SPEC-LIVROS.md'], keywords: 'colaboração ao vivo presença cursor offline réplica pendente conflito crdt yjs' },
      { slug: 'ia', title: 'IA que pede antes', summary: 'Agentes com token lpk_, política por livro e confirmação humana.', specs: ['docs/SPEC-AI.md'], keywords: 'ia ai agente claude mcp lpk token política consentimento confirmação' },
      { slug: 'espelhos', title: 'Espelhos e publicação', summary: 'Espelhos somente leitura entre servidores e livros públicos.', specs: ['docs/SPEC-ESPELHO-SELADO.md'], keywords: 'espelho mirror publicar publish federação selado e2e' },
    ],
  },
  {
    label: 'Formato',
    pages: [
      { slug: 'markdown', title: 'Markdown (LFM)', summary: 'O dialeto do lumi: CommonMark + GFM + convenções do Obsidian.', specs: ['docs/SPEC-LFM.md'], keywords: 'markdown lfm frontmatter wikilink callout embed transclusão tags matemática mermaid nota de rodapé' },
      { slug: 'arquivos', title: 'Arquivos Kanban e Canvas', summary: 'Como um quadro e um canvas ficam no disco.', specs: ['docs/SPEC-PARTE2.md'], keywords: 'kanban canvas json arquivo formato obsidian' },
    ],
  },
  {
    label: 'Self-hosting',
    pages: [
      { slug: 'configuracao', title: 'Variáveis de ambiente', summary: 'Todas as LUMI_* do servidor, com padrão e significado.', specs: ['server/cmd/lumi-server'], keywords: 'env variáveis ambiente configuração LUMI_ porta tls origens' },
      { slug: 'producao', title: 'Produção e backups', summary: 'Compose de produção atrás do Tailscale, backups e restauração.', specs: ['deploy/README.md'], keywords: 'produção tailscale backup restaurar migração https' },
      { slug: 'admin', title: 'Painel e CLI de admin', summary: 'API de admin, tokens lpa_, painel web e comandos do servidor.', specs: ['server/docs/ADMIN.md'], keywords: 'admin painel token lpa cli usuários sessões auditoria' },
    ],
  },
  {
    label: 'Por dentro',
    pages: [
      { slug: 'arquitetura', title: 'Arquitetura', summary: 'Clientes, servidor, Postgres e disco; sincronização e linhagem.', specs: ['docs/CRDT-CLIENT-PROTOCOL.md', 'SPEC.md'], keywords: 'arquitetura diagrama servidor postgres crdt epoch linhagem federação sync' },
      { slug: 'operacoes', title: 'Operações (lumi-ops/1)', summary: 'Planejadores puros, executor, changesets e desfazer.', specs: ['docs/SPEC-OPS.md'], keywords: 'operações ops planner executor changeset desfazer revert idempotência' },
      { slug: 'api', title: 'API', summary: 'Resumo da API REST, WebSocket e SSE, com links para as specs.', specs: ['SPEC.md', 'docs/CRDT-CLIENT-PROTOCOL.md'], keywords: 'api rest websocket sse endpoints ticket feed changes' },
    ],
  },
  {
    label: 'Contribuir',
    pages: [
      { slug: 'contribuir', title: 'Contribuir', summary: 'Monorepo, submódulos, como rodar cada parte e as convenções.', specs: ['CLAUDE.md'], keywords: 'contribuir desenvolvimento submódulos git build testes convenções commits' },
    ],
  },
];

export const pages: DocPage[] = groups.flatMap((g) => g.pages);

export function findPage(slug: string): DocPage | undefined {
  return pages.find((p) => p.slug === slug);
}

/** The v2 site's English slugs, so old links keep working. */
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
