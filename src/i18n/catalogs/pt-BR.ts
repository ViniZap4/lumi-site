// pt-BR, the source catalog: its shape is the type every other catalog
// must match (see ../types.ts). Strings with markup are rendered with
// {@html rich(…)}; they are authored here, never user input. Internal
// links are written from the root ("/docs/…", "/#baixar") and get the
// language prefix at render time.
//
// Sections:
// - meta, common, theme, footer, docs: the site's own chrome;
// - landing: the landing copy;
// - demo: what is *inside* the demo notes (user data: follows the site);
// - ui: the mock app chrome in the demos (follows the apps' languages);
// - diagrams: the SVG text.

const LICENSE = 'https://www.gnu.org/licenses/agpl-3.0.html';

const ui = {
  normal: 'NORMAL',
  insert: 'INSERIR',
  views: ['ler', 'ao vivo', 'fonte'] as [string, string, string],
  annaHere: 'Ana está na nota',
  synced: 'sincronizado',
  syncing: 'sincronizando',
  offline: 'offline',
  pending: (n: number) => `pendente ${n}`,
  paletteQuery: 'buscar comandos…',
  palette: ['Nova nota a partir de modelo', 'Agenda', 'Dividir na vertical', 'Modo zen'] as [string, string, string, string],
  explorerLegend: { move: 'mover', enter: 'entrar', back: 'voltar', close: 'fechar' },
  explorerClosed: 'Explorador fechado.',
  explorerReopen: 'abre de novo.',
  tuiLegend: { move: 'mover', open: 'abrir', commands: 'comandos', help: 'ajuda' },
  projectTabs: ['Projeto', 'Backlog', 'Sprint', 'Roadmap', 'Issues', 'Relatórios'] as [string, string, string, string, string, string],
  roadmapFoot: 'velocidade média: últimas 3 sprints · saúde:',
  onTrack: 'no ritmo',
  calLocale: 'pt-BR',
  calKeys: { month: 'mês', week: 'semana', today: 'hoje' },
  ai: {
    wants: 'Quer alterar o livro',
    deleteCard: (card: string, board: string) => `<code>card.delete</code> “${card}” em <i>${board}</i>`,
    moveCards: (lane: string) => `<code>card.move</code> 3 cartões para <i>${lane}</i>`,
    why: 'Por que pedir: apagar é destrutivo · a execução leu um livro compartilhado',
    approve: 'Aprovar',
    reject: 'Recusar',
    expires: 'expira em 2 min',
    applied: 'Aplicado como uma alteração (changeset)',
    appliedWhy: 'origem <code>ai:mcp</code> · 4 operações · aparece na atividade',
    undo: 'Desfazer alteração da IA',
    rejected: 'Recusado. Nada mudou.',
    again: 'Ver de novo',
    undone: 'Desfeito. O livro voltou ao que era.',
    undoneWhy: 'a reversão também é um changeset: <code>ai:mcp:revert</code>',
  },
};

const messages = {
  meta: {
    homeTitle: 'lumi — notas em markdown, no seu disco, ao vivo',
    homeDesc:
      'lumi é um sistema de notas local-first em markdown. Livros portáteis, colaboração ao vivo por CRDT num servidor seu, apps para web, Mac e terminal com o mesmo teclado vim.',
    ogDesc: 'Notas local-first em markdown, colaboração ao vivo num servidor seu, e o mesmo teclado na web, no Mac e no terminal.',
    docsSuffix: 'docs do lumi',
    ogImageAlt: 'lumi: uma nota em markdown com o cursor de uma colaboradora e o ponto de sincronização.',
    jsonLdDesc:
      'Sistema de notas local-first em markdown, com livros portáteis, colaboração ao vivo por CRDT num servidor próprio e clientes para web, macOS e terminal.',
    noscript: 'lumi: notas local-first em markdown. Veja o código e as versões em',
  },

  common: {
    skip: 'Pular para o conteúdo',
    home: 'lumi, página inicial',
    navMain: 'Principal',
    features: 'Recursos',
    docs: 'Docs',
    download: 'Baixar',
    language: 'Idioma',
    languageOf: (name: string) => `Idioma: ${name}`,
  },

  theme: { label: 'Tema', current: (n: string) => `Tema: ${n}`, mode: 'Modo', auto: 'Sistema', dark: 'Escuro', light: 'Claro', classic: 'clássicos', identity: 'identidade' },

  footer: {
    tagline: `Notas local-first em markdown. Código aberto, <a href="${LICENSE}" rel="noopener">AGPL-3.0</a>.`,
    repos: 'Repositórios',
    docs: 'Documentação',
    repoDesc: { monorepo: 'monorepo', server: 'servidor', web: 'web', mac: 'Mac', terminal: 'terminal', spec: 'specs e vetores', site: 'este site' },
    links: { instalar: 'Instalar', servidor: 'Hospedar', teclado: 'Teclado', arquitetura: 'Arquitetura', contribuir: 'Contribuir' },
  },

  landing: {
    badge: (v: string) => `v${v} · em desenvolvimento ativo`,
    h1: 'Suas notas em markdown.<br />No seu disco. <span class="lit">Ao vivo.</span>',
    sub: 'O lumi é um caderno <em>local-first</em>: cada livro é uma pasta de arquivos <code>.md</code>. Ligue um livro a um servidor seu e escreva junto, em tempo real, na web, no Mac e no terminal, com o mesmo mapa de teclas.',
    ctaDownload: 'Baixar o lumi',
    ctaDocs: 'Ler a documentação',
    license: `Código aberto (<a href="${LICENSE}" rel="noopener">AGPL-3.0</a>). Gratuito, para a comunidade: quem modificar e distribuir ou oferecer como serviço publica o código.`,
    noCloud: 'Sem nuvem de terceiros: o servidor é seu.',
    /** Shown only on the Spanish site; empty elsewhere. */
    appsLangNote: '',

    local: {
      eyebrow: 'Local-first',
      h2: 'Markdown no disco é a fonte da verdade.',
      lede: 'Um livro é uma pasta portátil. Abra no lumi, no Obsidian, no vim ou no Finder. O servidor projeta os arquivos num CRDT para a edição ao vivo, mas o que fica no disco continua sendo markdown com frontmatter YAML.',
      ticks: [
        '<b>Livros locais</b> vivem só no seu aparelho. <b>Livros ligados</b> sincronizam com uma conta num servidor.',
        'Edições feitas fora do lumi entram no CRDT pelo observador de arquivos.',
        'Um dialeto fixado, <a href="/docs/markdown">LFM</a>: CommonMark + GFM + as convenções do Obsidian.',
      ],
      viewAs: 'Ver a nota como',
      read: 'ler',
      source: 'fonte',
    },

    clients: {
      eyebrow: 'Três clientes, um livro',
      h2: 'Web, Mac e terminal. A mesma nota, as mesmas teclas.',
      lede: 'Cada cliente é nativo do seu lugar e fala o mesmo protocolo. Uma conta é um servidor mais um usuário, e você pode ter várias, inclusive no mesmo servidor.',
      tabsLabel: 'Clientes',
      terminal: 'Terminal',
      macAlt: 'O app do Mac: a nota ocupa a janela, sem barra de título, com a paleta de comandos aberta em vidro',
      webAlt: 'O cliente web num navegador: duas notas lado a lado em divisões, com a prévia ao vivo',
      tuiAlt: 'O lumi no terminal: colunas do explorador à esquerda, a nota desenhada à direita e a linha de status com o modo, o caminho e a legenda das teclas',
      webUrl: 'lumi.seu-servidor.example/#/b/…/n/…',
      mac: {
        p: 'SwiftUI nativo, com motor vim próprio (registros, macros, objetos de texto, <code>.vimrc</code>). Edita offline com réplica local e entra na mesma conta do terminal por um link de aparelho que sempre pede sua permissão.',
        li: ['macOS 26+, Apple Silicon e Intel', 'Vidro nos painéis flutuantes', 'IA opcional no próprio app, desligada por padrão'],
      },
      web: {
        p: 'Svelte 5 com CodeMirror e modo vim. Divisões, quadros, canvas, projetos e calendário, tudo carregado sob demanda. Funciona offline depois da primeira visita, com réplicas no IndexedDB.',
        li: ['Servido pelo seu próprio servidor', 'Leitura, ao vivo e fonte, com prévia lado a lado', 'Leitor público anônimo para livros publicados'],
      },
      tui: {
        p: 'Go com Bubbletea: explorador em colunas, markdown desenhado com calma, quadros e canvas legíveis. Edita no seu <code>$EDITOR</code> e envia com um diff de três vias, sem perder o que outra pessoa escreveu ao mesmo tempo.',
        li: ['macOS, Linux e Windows', 'Comandos: <code>lumi agenda</code>, <code>lumi open</code>, <code>lumi mcp</code>', 'Mesmo mapa de teclas dos apps'],
      },
    },

    collab: {
      eyebrow: 'Colaboração ao vivo',
      h2: 'Escreva junto. Ou sozinho, offline.',
      lede: 'Web e Mac editam ao vivo por Yjs: cada tecla vira uma operação mínima, os cursores de quem está na nota deslizam no lugar, e a edição de outra pessoa acende uma vez onde aconteceu. Sem rede, a nota continua editável e se funde sozinha quando você volta.',
      caption: 'Entrar numa nota: vazio primeiro, depois o SyncStep2. Nunca semear texto local.',
    },

    keyboard: {
      eyebrow: 'Teclado primeiro',
      h2: 'Um explorador flutuante. Um mapa de teclas.',
      lede: 'Não há barra lateral: a navegação é um explorador em colunas que aparece com <kbd>-</kbd> e some quando você abre a nota. Vim por padrão, mouse sempre funciona.',
      keys: {
        palette: 'paleta de comandos',
        leader: 'líder: após 400 ms mostra o que vem depois',
        hints: 'dicas: rótulos em tudo que é clicável',
        split: 'divide o painel; <kbd>Ctrl-h</kbd>…<kbd>l</kbd> navega',
        books: 'Início: os livros de todas as contas',
      },
      more: 'O mapa completo →',
    },

    views: {
      eyebrow: 'Visões',
      h2: 'Quadros, canvas, projetos e agenda. Tudo é arquivo.',
      lede: 'Um quadro Kanban é uma nota com colunas <code>##</code>; um canvas é JSON Canvas 1.0; um projeto é uma pasta de notas. Cada mudança é uma edição mínima e um passo de desfazer, e o Obsidian abre os mesmos arquivos.',
      tabsLabel: 'Visões',
      tabs: { kanban: 'Kanban', canvas: 'Canvas', projetos: 'Projetos', calendario: 'Calendário' },
      projectsHint: 'Projeto, backlog, sprints, marcos, épicos e issues em markdown; velocidade e saúde são calculadas, nunca gravadas.',
      calendarHint: 'Datas vêm dos tokens nas tarefas e cartões (<code>📅</code> <code>⏳</code> <code>🔁</code>). Assine o calendário por um feed ICS só de leitura.',
      shortcut: 'Atalho:',
      kanbanHint: 'Clique num cartão, ou foque e use <kbd>H</kbd> <kbd>L</kbd>. No disco: <code>## Feito</code> e <code>- [x] …</code>',
      kanbanLane: (title: string, n: number) => `${title}, ${n} ${n === 1 ? 'cartão' : 'cartões'}`,
      canvasHint: 'Arraste um nó, ou foque e use as setas. No disco: um <code>.canvas</code> em JSON Canvas 1.0.',
      canvasLabel: 'Canvas de demonstração: arraste os nós ou foque e use as setas',
      canvasNode: (text: string, file: boolean) => `${text}, nó ${file ? 'de arquivo' : 'de texto'}`,
      roadmapAlt: 'Roadmap com três sprints, três épicos e o marco v1 no meio da sprint S51',
      calendarAlt: 'Calendário de dezembro de 2026 com prazos, uma retro que se repete a cada duas semanas e um lembrete',
    },

    ai: {
      eyebrow: 'IA opcional',
      h2: 'Uma IA que pede antes de escrever.',
      lede: 'O lumi não depende de IA. Se você quiser, um agente (o seu Claude Code via <code>lumi mcp</code>, o app do Mac, o terminal) entra como mais uma presença na nota, com token próprio e limites claros.',
      ticks: [
        'Pode o que <b>você</b> pode, ∩ o escopo do token ∩ a política de IA do livro. Membros, papéis e convites: nunca.',
        'Apagar, ou escrever depois de ler um livro compartilhado, espera uma pessoa aprovar.',
        'Toda escrita é um changeset com “Desfazer alteração da IA”.',
      ],
      more: 'Como funciona →',
    },

    host: {
      caption: 'Clientes, servidor, Postgres e o disco.',
      eyebrow: 'Self-hosting e privacidade',
      h2: 'O servidor é seu. Os dados também.',
      lede: 'Um <code>docker compose up</code> sobe Postgres, servidor e web. Em produção, cada serviço pode ficar atrás de um sidecar do Tailscale, sem nenhuma porta aberta no host.',
      ticks: [
        '<b>LGPD como regra:</b> sair da conta apaga as réplicas offline do aparelho, depois de oferecer exportar.',
        'Os apps nunca falam com sites de terceiros: até os ícones de links passam pelo seu servidor.',
        'O leitor público é anônimo: sem cookies, sem conta, sem referer.',
        'Papéis por livro em toda mutação; senhas com bcrypt; bloqueio após 10 tentativas.',
        '<b>Para organizações, se você quiser:</b> grupos, SSO (OIDC e GitHub), segundo fator e pastas restritas. <a href="/docs/empresas">Organizações e acesso</a>.',
      ],
      more: 'Hospedar em cinco minutos →',
    },

    dl: {
      eyebrow: 'Baixar',
      lede: (date: string, sums: string) => `Publicado em ${date}. Os arquivos ficam no GitHub; confira com o <a href="${sums}">SHA256SUMS.txt</a>.`,
      appsLang: 'Os apps estão em <b>português e inglês</b> e seguem o idioma do sistema.',
      macWarnTitle: 'O app do Mac não é notarizado',
      macWarn: 'Na primeira vez, clique com o botão direito em Lumi e escolha Abrir, ou rode',
      notes: 'Notas da versão',
      all: 'todas as versões',
      guide: 'guia de instalação',
    },

    end: {
      h2: 'Comece por um livro local.',
      lede: 'Sem conta, sem servidor: uma pasta e o lumi. Quando quiser escrever com alguém, ligue o livro a um servidor.',
      start: 'Começar',
      github: 'Ver no GitHub',
    },
  },

  /** Inside the demos: note text, names, cards. User data, so it follows the site. */
  demo: {
    ana: 'Ana',
    you: 'Você',
    book: 'Equipe',
    meetings: 'reuniões',
    projects: 'Projetos',
    noteTitle: 'Lançamento da v1',
    noteFile: '~/livros/equipe/reuniões/Lançamento da v1.md',
    noteSlug: 'lancamento-da-v1',
    tags: ['lançamento', 'equipe'] as [string, string],
    decision: 'Decisão',
    decisionText: 'Publicar na sexta, depois da retro.',
    taskDone: 'Fechar a lista de mudanças',
    taskOpen: 'Escrever o anúncio',
    taskVideo: 'Gravar o vídeo da demo',
    due: '10 dez',
    dueVideo: '12 dez',
    linkTarget: 'Roteiro da demo',
    see: 'Ver',
    intro: 'Notas da reunião de terça. Cada pessoa tem o mesmo arquivo <code>.md</code> no próprio disco.',
    introShort: 'Notas da reunião de terça.',
    anaTypes: [' — revisar', ' com a', ' equipe'] as [string, string, string],
    typeHere: 'Escreva aqui. Você também está na nota.',
    typeHereLabel: 'Escreva aqui: é uma demonstração, nada é enviado',
    replay: '↻ de novo',
    replayLabel: 'Ver a Ana editar de novo',
    explorerRole: 'explorador de demonstração',
    explorerLabel: 'Explorador de demonstração. Use j e k para mover, l para entrar, h para voltar, hífen para fechar.',
    explorerTry: 'Clique aqui e use',
    tree: {
      diary: 'Diário',
      diary1: 'Revisei o roteiro da demo. Amanhã: gravar.',
      diary2: '- [ ] gravar o vídeo ⏳ 2026-12-04',
      launch: 'Lançamento',
      launchText: 'lumi: project · key: LAN · status: ativo',
      board: 'Quadro',
      boardText: 'kanban-plugin: board — A fazer · Fazendo · Feito',
      map: 'Mapa.canvas',
      retro: 'Retro de novembro',
      retroText: 'O que foi bem: o modo offline. A melhorar: a ajuda.',
      templates: 'Modelos',
      tplDiary: '# {{date:dddd, D [de] MMMM}}',
      tplMeeting: 'Reunião',
      tplMeetingText: '## Pauta\n- {{cursor}}',
      ideas: 'ideias',
      ideasText: 'Um livro é só uma pasta. Abra no editor que quiser.',
      reading: 'leituras',
    },
    lanes: ['A fazer', 'Fazendo', 'Feito'] as [string, string, string],
    cards: { a: 'Gravar o vídeo da demo', b: 'Revisar a página de docs', c: 'Escrever o anúncio', d: 'Fechar a lista de mudanças', e: 'Testar o modo offline' },
    canvas: {
      idea: 'Ideia',
      ideaSub: 'publicar as docs',
      launchFile: 'Lançamento.md',
      launchSub: '#Objetivos',
      script: 'Roteiro da demo',
      retro: 'Retro',
      retroSub: 'reuniões/',
      details: 'detalha',
      then: 'depois',
    },
    offline: {
      agenda: 'Pauta da sexta',
      mine: ['fechar a lista de mudanças', 'revisar as docs', 'testar o modo offline', 'gravar a demo'],
      hers: ['marcar a retro', 'escrever o anúncio', 'publicar o livro'],
      write: 'Escrever uma linha',
      goOffline: 'Ficar offline',
      reconnect: 'Reconectar',
      reset: 'Recomeçar',
      youInitial: 'V',
    },
    epics: ['Editor offline', 'Docs novas', 'Publicação'] as [string, string, string],
    cal: { retro: 'Retro', reviewDocs: 'Revisar docs', announce: 'Anúncio', remind: '09:00 lembrar', video: 'Vídeo da demo', milestone: 'Marco v1' },
    ai: { book: 'Equipe', oldDraft: 'Rascunho antigo', board: 'Quadro', done: 'Feito', token: 'notas-do-trabalho' },
  },

  ui,

  docs: {
    nav: 'Documentação',
    search: 'Buscar nas docs',
    none: (q: string) => `Nada com “${q}”.`,
    summarizes: 'Resume',
    prev: 'Anterior',
    next: 'Próxima',
    prevNext: 'Página anterior e próxima',
    keyCol: 'Tecla',
    doesCol: 'Faz',
    groups: { start: 'Começar', guide: 'Guia', format: 'Formato', host: 'Self-hosting', inside: 'Por dentro', contribute: 'Contribuir' },
    pages: {
      instalar: { title: 'Instalar os apps', summary: 'Mac, terminal e web: baixar, abrir, entrar numa conta.', keywords: 'download dmg tui baixar macos linux windows login entrar xattr notarizado idioma português inglês' },
      servidor: { title: 'Hospedar o servidor', summary: 'Docker Compose em cinco minutos: Postgres, servidor e web.', keywords: 'docker compose self-host servidor instalar postgres admin primeiro acesso convite' },
      livros: { title: 'Livros e contas', summary: 'Contas por servidor, livros locais e ligados, status de sincronização.', keywords: 'livro vault conta account servidor local ligado status sincronizando offline books.yaml accounts.yaml device link' },
      explorador: { title: 'Explorador e painéis', summary: 'O explorador flutuante, divisões, links, prévia ao passar o mouse.', keywords: 'explorador explorer yazi miller divisão split painel pane zoom hover link gf livros cruzados início' },
      visoes: { title: 'Visões: Kanban, Canvas, tabelas', summary: 'Leitura, ao vivo e fonte; quadros Kanban, JSON Canvas e tabelas editáveis.', keywords: 'kanban quadro canvas tabela table leitura live source fonte cartão card nó node' },
      teclado: { title: 'Teclado', summary: 'Um mapa para web, Mac e terminal: líder Space, dicas, which-key.', keywords: 'teclado atalhos keymap vim space líder leader dicas hint which-key paleta comandos' },
      datas: { title: 'Datas, agenda e calendário', summary: 'Tokens de data, repetição, notas diárias, lembretes e o feed ICS.', keywords: 'datas agenda calendário prazo lembrete repetir recorrência diário daily ics webcal lpc' },
      modelos: { title: 'Modelos e pastas', summary: 'A pasta Modelos, placeholders, regras por pasta e tarefa → nota.', keywords: 'modelos templates placeholders pasta regras promover tarefa' },
      projetos: { title: 'Projetos e tarefas', summary: 'Projetos em markdown: seis vistas, o painel da issue, propriedades com tipo, o quadro vivo e status de tarefa.', keywords: 'projeto backlog sprint marco milestone épico epic issue roadmap velocidade status tarefa quadro lista árvore vistas painel propriedades tipo seletor de data fluxo caminho comentários quadro vivo' },
      colaboracao: { title: 'Colaboração e offline', summary: 'Edição ao vivo, presença, réplicas offline e conflitos.', keywords: 'colaboração ao vivo presença cursor offline réplica pendente conflito crdt yjs' },
      ia: { title: 'IA que pede antes', summary: 'Agentes com token lpk_, política por livro e confirmação humana.', keywords: 'ia ai agente claude mcp lpk token política consentimento confirmação' },
      espelhos: { title: 'Espelhos e publicação', summary: 'Espelhos somente leitura entre servidores e livros públicos.', keywords: 'espelho mirror publicar publish federação selado e2e' },
      empresas: { title: 'Organizações e acesso', summary: 'Opcional: organização, grupos, tipos de livro, SSO, MFA, pastas restritas e auditoria.', keywords: 'organização empresa grupo time sso oidc github dispositivo mfa totp recuperação pasta restrita cadeado selo de acesso auditoria retenção histórico concessão' },
      markdown: { title: 'Markdown (LFM)', summary: 'O dialeto do lumi: CommonMark + GFM + convenções do Obsidian.', keywords: 'markdown lfm frontmatter wikilink callout embed transclusão tags matemática mermaid nota de rodapé' },
      arquivos: { title: 'Arquivos Kanban e Canvas', summary: 'Como um quadro e um canvas ficam no disco.', keywords: 'kanban canvas json arquivo formato obsidian' },
      configuracao: { title: 'Variáveis de ambiente', summary: 'Todas as LUMI_* do servidor, com padrão e significado.', keywords: 'env variáveis ambiente configuração LUMI_ porta tls origens' },
      producao: { title: 'Produção e backups', summary: 'Compose de produção atrás do Tailscale, backups e restauração.', keywords: 'produção tailscale backup restaurar migração https' },
      admin: { title: 'Painel e CLI de admin', summary: 'API de admin, tokens lpa_, painel web e comandos do servidor.', keywords: 'admin painel token lpa cli usuários sessões auditoria' },
      arquitetura: { title: 'Arquitetura', summary: 'Clientes, servidor, Postgres e disco; sincronização e linhagem.', keywords: 'arquitetura diagrama servidor postgres crdt epoch linhagem federação sync' },
      operacoes: { title: 'Operações (lumi-ops/1)', summary: 'Planejadores puros, executor, changesets e desfazer.', keywords: 'operações ops planner executor changeset desfazer revert idempotência' },
      api: { title: 'API', summary: 'Resumo da API REST, WebSocket e SSE, com links para as specs.', keywords: 'api rest websocket sse endpoints ticket feed changes' },
      contribuir: { title: 'Contribuir', summary: 'Monorepo, submódulos, como rodar cada parte, as convenções e a licença AGPL-3.0.', keywords: 'contribuir desenvolvimento submódulos git build testes convenções commits licença agpl' },
    },
  },

  diagrams: {
    arch: {
      title: 'Arquitetura do lumi',
      desc: 'Os clientes web, Mac e terminal falam com o lumi-server. Web e Mac usam WebSocket com ticket, REST e o feed SSE; o terminal usa REST com diff de três vias e o feed. O servidor guarda usuários, papéis e o estado Yjs no Postgres e espelha cada nota como markdown no disco, que é a fonte da verdade. Edições externas no disco voltam ao CRDT pelo fswatch. Servidores se federam entre si.',
      terminal: 'Terminal',
      serverSub: ['API :8080 · admin :8081 (opcional)', 'sala CRDT por nota (yrs) · papéis por livro'],
      yjsState: 'estado Yjs',
      mirrors: 'espelha .md (500 ms)',
      pgSub: ['usuários, papéis, auditoria', 'estado e updates Yjs'],
      disk: 'Disco',
      diskSub: ['markdown + YAML', 'a fonte da verdade'],
      federation: 'outros servidores lumi ⇄ federação (réplica ou espelho só de ida)',
    },
    sync: {
      title: 'Como um cliente entra numa nota ao vivo',
      desc: 'O cliente pede um ticket de WebSocket, recebe o ticket e o crdt_epoch da nota, abre o socket com um documento Yjs vazio, troca SyncStep1 e SyncStep2 com o servidor e só depois de receber o SyncStep2 passa a editar, sempre com operações mínimas em intervalos.',
      client: 'Cliente',
      server: 'Servidor',
      steps: [
        ['POST …/ws-ticket {mode}', 'edit ou read'],
        ['{ticket, crdt_epoch}', 'uso único, vale 30 s'],
        ['WS ?ticket=… com Y.Doc vazio', 'nunca semeia texto local'],
        ['SyncStep1 (state vector)', ''],
        ['SyncStep1 + SyncStep2', ''],
        ['SyncStep2: o que falta', 'agora sim: AO VIVO'],
        ['edições como operações em intervalos', 'nunca “substituir tudo”'],
      ] as [string, string][],
    },
  },
};

export default messages;
