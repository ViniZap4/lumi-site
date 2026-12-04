<script lang="ts">
  import EditorMock from './EditorMock.svelte';
  import ExplorerDemo from './ExplorerDemo.svelte';
  import KanbanDemo from './KanbanDemo.svelte';
  import CanvasDemo from './CanvasDemo.svelte';
  import CalendarMini from './CalendarMini.svelte';
  import RoadmapMini from './RoadmapMini.svelte';
  import OfflineDemo from './OfflineDemo.svelte';
  import AiConfirmDemo from './AiConfirmDemo.svelte';
  import ClientsShowcase from './ClientsShowcase.svelte';
  import Figure from '../diagrams/Figure.svelte';
  import SyncFlow from '../diagrams/SyncFlow.svelte';
  import Architecture from '../diagrams/Architecture.svelte';
  import { release } from '../lib/release.ts';

  let disk: 'ler' | 'fonte' = $state('ler');
  type View = 'kanban' | 'canvas' | 'projetos' | 'calendario';
  let view: View = $state('kanban');
  const views: { id: View; label: string; key: string }[] = [
    { id: 'kanban', label: 'Kanban', key: 'Space n k' },
    { id: 'canvas', label: 'Canvas', key: 'Space n c' },
    { id: 'projetos', label: 'Projetos', key: 'Space P r' },
    { id: 'calendario', label: 'Calendário', key: 'Space d c' },
  ];
</script>

<main>
  <!-- Hero -->
  <section class="hero">
    <div class="glow" aria-hidden="true"></div>
    <div class="wrap hero-in">
      <div class="copy">
        <p class="badge"><span class="dot"></span> v{release.version} · em desenvolvimento ativo</p>
        <h1>Suas notas em markdown.<br />No seu disco. <span class="lit">Ao vivo.</span></h1>
        <p class="sub">
          O lumi é um caderno <em>local-first</em>: cada livro é uma pasta de arquivos <code>.md</code>. Ligue um livro a um servidor seu e escreva junto, em tempo real, na web, no Mac e no terminal, com o mesmo mapa de teclas.
        </p>
        <div class="cta">
          <a class="btn primary" href="#baixar">Baixar o lumi</a>
          <a class="btn" href="/docs/instalar">Ler a documentação</a>
        </div>
        <p class="note">Código aberto (MIT). Sem nuvem de terceiros: o servidor é seu.</p>
      </div>
      <div class="demo"><EditorMock /></div>
    </div>
  </section>

  <!-- Pillar: local-first -->
  <section id="recursos" class="sec">
    <div class="wrap two">
      <div>
        <p class="eyebrow">Local-first</p>
        <h2>Markdown no disco é a fonte da verdade.</h2>
        <p class="lede">Um livro é uma pasta portátil. Abra no lumi, no Obsidian, no vim ou no Finder. O servidor projeta os arquivos num CRDT para a edição ao vivo, mas o que fica no disco continua sendo markdown com frontmatter YAML.</p>
        <ul class="ticks">
          <li><b>Livros locais</b> vivem só no seu aparelho. <b>Livros ligados</b> sincronizam com uma conta num servidor.</li>
          <li>Edições feitas fora do lumi entram no CRDT pelo observador de arquivos.</li>
          <li>Um dialeto fixado, <a href="/docs/markdown">LFM</a>: CommonMark + GFM + as convenções do Obsidian.</li>
        </ul>
      </div>
      <div class="disk">
        <div class="seg" role="radiogroup" aria-label="Ver a nota como">
          <button role="radio" aria-checked={disk === 'ler'} onclick={() => (disk = 'ler')}>ler</button>
          <button role="radio" aria-checked={disk === 'fonte'} onclick={() => (disk = 'fonte')}>fonte</button>
        </div>
        {#key disk}
          <div class="file">
            <div class="fname">~/livros/equipe/reuniões/Lançamento da v1.md</div>
            {#if disk === 'ler'}
              <div class="read">
                <h3>Lançamento da v1</h3>
                <div class="tags"><span>#lançamento</span><span>#equipe</span></div>
                <div class="co"><b>Decisão</b> Publicar na sexta, depois da retro.</div>
                <ul>
                  <li><span class="cb done"></span><s>Fechar a lista de mudanças</s></li>
                  <li><span class="cb"></span>Escrever o anúncio <span class="due">10 dez</span></li>
                  <li>Ver <a href="/docs/markdown" tabindex="-1">Roteiro da demo</a></li>
                </ul>
              </div>
            {:else}
              <pre class="src"><span class="fm">---
id: lancamento-da-v1
title: Lançamento da v1
tags:
  - lançamento
  - equipe
---</span>
<span class="h">#</span> Lançamento da v1

<span class="k">&gt; [!tip]</span> Decisão
<span class="k">&gt;</span> Publicar na sexta, depois da retro.

<span class="k">- [x]</span> Fechar a lista de mudanças
<span class="k">- [ ]</span> Escrever o anúncio <span class="k">📅 2026-12-10</span>
- Ver <span class="k">[[Roteiro da demo]]</span></pre>
            {/if}
          </div>
        {/key}
      </div>
    </div>
  </section>

  <!-- Three clients -->
  <section class="sec alt">
    <div class="wrap">
      <p class="eyebrow">Três clientes, um livro</p>
      <h2>Web, Mac e terminal. A mesma nota, as mesmas teclas.</h2>
      <p class="lede narrow">Cada cliente é nativo do seu lugar e fala o mesmo protocolo. Uma conta é um servidor mais um usuário, e você pode ter várias, inclusive no mesmo servidor.</p>
      <ClientsShowcase />
    </div>
  </section>

  <!-- Collaboration -->
  <section class="sec">
    <div class="wrap two">
      <div>
        <p class="eyebrow">Colaboração ao vivo</p>
        <h2>Escreva junto. Ou sozinho, offline.</h2>
        <p class="lede">Web e Mac editam ao vivo por Yjs: cada tecla vira uma operação mínima, os cursores de quem está na nota deslizam no lugar, e a edição de outra pessoa acende uma vez onde aconteceu. Sem rede, a nota continua editável e se funde sozinha quando você volta.</p>
        <OfflineDemo />
      </div>
      <Figure caption="Entrar numa nota: vazio primeiro, depois o SyncStep2. Nunca semear texto local." play max={480}>
        <SyncFlow />
      </Figure>
    </div>
  </section>

  <!-- Keyboard -->
  <section class="sec alt">
    <div class="wrap two rev">
      <ExplorerDemo />
      <div>
        <p class="eyebrow">Teclado primeiro</p>
        <h2>Um explorador flutuante. Um mapa de teclas.</h2>
        <p class="lede">Não há barra lateral: a navegação é um explorador em colunas que aparece com <kbd>-</kbd> e some quando você abre a nota. Vim por padrão, mouse sempre funciona.</p>
        <dl class="keys">
          <div><dt><kbd>Space</kbd> <kbd>Space</kbd></dt><dd>paleta de comandos</dd></div>
          <div><dt><kbd>Space</kbd></dt><dd>líder: após 400 ms mostra o que vem depois</dd></div>
          <div><dt><kbd>f</kbd></dt><dd>dicas: rótulos em tudo que é clicável</dd></div>
          <div><dt><kbd>Ctrl-w</kbd> <kbd>v</kbd></dt><dd>divide o painel; <kbd>Ctrl-h</kbd>…<kbd>l</kbd> navega</dd></div>
          <div><dt><kbd>g</kbd> <kbd>b</kbd></dt><dd>livros de todas as contas</dd></div>
        </dl>
        <a href="/docs/teclado" class="more">O mapa completo →</a>
      </div>
    </div>
  </section>

  <!-- Views -->
  <section class="sec">
    <div class="wrap">
      <p class="eyebrow">Visões</p>
      <h2>Quadros, canvas, projetos e agenda. Tudo é arquivo.</h2>
      <p class="lede narrow">Um quadro Kanban é uma nota com colunas <code>##</code>; um canvas é JSON Canvas 1.0; um projeto é uma pasta de notas. Cada mudança é uma edição mínima e um passo de desfazer, e o Obsidian abre os mesmos arquivos.</p>
      <div class="seg views" role="tablist" aria-label="Visões">
        {#each views as v (v.id)}
          <button role="tab" aria-selected={view === v.id} aria-controls="panel-views" id="vt-{v.id}" onclick={() => (view = v.id)}>{v.label}</button>
        {/each}
      </div>
      <div class="viewpanel" id="panel-views" role="tabpanel" aria-labelledby="vt-{view}">
        {#key view}
          <div class="arrive">
            {#if view === 'kanban'}
              <KanbanDemo />
            {:else if view === 'canvas'}
              <CanvasDemo />
            {:else if view === 'projetos'}
              <RoadmapMini />
              <p class="hint">Projeto, backlog, sprints, marcos, épicos e issues em markdown; velocidade e saúde são calculadas, nunca gravadas.</p>
            {:else}
              <CalendarMini />
              <p class="hint">Datas vêm dos tokens nas tarefas e cartões (<code>📅</code> <code>⏳</code> <code>🔁</code>). Assine o calendário por um feed ICS só de leitura.</p>
            {/if}
            <p class="kbd-hint">Atalho: <kbd>{views.find((v) => v.id === view)?.key}</kbd></p>
          </div>
        {/key}
      </div>
    </div>
  </section>

  <!-- AI -->
  <section class="sec alt">
    <div class="wrap two">
      <div>
        <p class="eyebrow">IA opcional</p>
        <h2>Uma IA que pede antes de escrever.</h2>
        <p class="lede">O lumi não depende de IA. Se você quiser, um agente (o seu Claude Code via <code>lumi mcp</code>, o app do Mac, o terminal) entra como mais uma presença na nota, com token próprio e limites claros.</p>
        <ul class="ticks">
          <li>Pode o que <b>você</b> pode, ∩ o escopo do token ∩ a política de IA do livro. Membros, papéis e convites: nunca.</li>
          <li>Apagar, ou escrever depois de ler um livro compartilhado, espera uma pessoa aprovar.</li>
          <li>Toda escrita é um changeset com “Desfazer alteração da IA”.</li>
        </ul>
        <a href="/docs/ia" class="more">Como funciona →</a>
      </div>
      <AiConfirmDemo />
    </div>
  </section>

  <!-- Self-hosting + privacy -->
  <section class="sec">
    <div class="wrap two">
      <Figure caption="Clientes, servidor, Postgres e o disco." play max={480}>
        <Architecture />
      </Figure>
      <div>
        <p class="eyebrow">Self-hosting e privacidade</p>
        <h2>O servidor é seu. Os dados também.</h2>
        <p class="lede">Um <code>docker compose up</code> sobe Postgres, servidor e web. Em produção, cada serviço pode ficar atrás de um sidecar do Tailscale, sem nenhuma porta aberta no host.</p>
        <ul class="ticks">
          <li><b>LGPD como regra:</b> sair da conta apaga as réplicas offline do aparelho, depois de oferecer exportar.</li>
          <li>Os apps nunca falam com sites de terceiros: até os ícones de links passam pelo seu servidor.</li>
          <li>O leitor público é anônimo: sem cookies, sem conta, sem referer.</li>
          <li>Papéis por livro em toda mutação; senhas com bcrypt; bloqueio após 10 tentativas.</li>
        </ul>
        <a href="/docs/servidor" class="more">Hospedar em cinco minutos →</a>
      </div>
    </div>
  </section>

  <!-- Download -->
  <section id="baixar" class="sec alt">
    <div class="wrap">
      <p class="eyebrow">Baixar</p>
      <h2>lumi {release.tag}</h2>
      <p class="lede narrow">Publicado em {release.date}. Os arquivos ficam no GitHub; confira com o <a href={release.url(release.sums)}>SHA256SUMS.txt</a>.</p>
      <div class="dl">
        {#each release.assets as a (a.file)}
          <a class="asset" href={release.url(a.file)} rel="noopener">
            <span class="os">{a.os}</span>
            <span class="what">{a.what}</span>
            <span class="fn">{a.file}</span>
          </a>
        {/each}
      </div>
      <div class="callout warning">
        <span class="t">O app do Mac não é notarizado</span>
        Na primeira vez, clique com o botão direito em Lumi e escolha Abrir, ou rode <code>xattr -dr com.apple.quarantine /Applications/Lumi.app</code>.
      </div>
      <p class="rel"><a href={release.page}>Notas da versão</a> · <a href="https://github.com/ViniZap4/lumi/releases">todas as versões</a> · <a href="/docs/instalar">guia de instalação</a></p>
    </div>
  </section>

  <!-- CTA -->
  <section class="sec end">
    <div class="wrap center">
      <h2>Comece por um livro local.</h2>
      <p class="lede narrow">Sem conta, sem servidor: uma pasta e o lumi. Quando quiser escrever com alguém, ligue o livro a um servidor.</p>
      <div class="cta">
        <a class="btn primary" href="/docs/instalar">Começar</a>
        <a class="btn" href="https://github.com/ViniZap4/lumi" target="_blank" rel="noopener">Ver no GitHub</a>
      </div>
    </div>
  </section>
</main>

<style>
  .wrap { max-width: 1180px; margin: 0 auto; padding: 0 16px; }
  .sec { padding: 88px 0; }
  .sec.alt { background: var(--surface-sunk); }
  h2 { font-size: clamp(26px, 4vw, 36px); line-height: 1.15; font-weight: 680; letter-spacing: var(--tracking-tight); margin: 8px 0 14px; text-wrap: balance; max-width: 22ch; }
  .lede { color: var(--ink-2); font-size: 16.5px; line-height: 1.6; margin-bottom: 20px; }
  .narrow { max-width: 62ch; }
  .two { display: grid; gap: 40px; align-items: center; }
  .two > * { min-width: 0; }
  @media (min-width: 960px) { .two { grid-template-columns: 1fr 1fr; gap: 56px; } }
  code { font-size: 0.86em; padding: 0.08em 0.34em; border-radius: 5px; background: var(--surface-2); }
  .more { display: inline-block; margin-top: 14px; font-weight: 560; }
  .ticks { display: grid; gap: 10px; margin: 4px 0 0; color: var(--ink-2); font-size: 15px; }
  .ticks li { position: relative; padding-left: 20px; }
  .ticks li::before { content: ''; position: absolute; left: 2px; top: 0.62em; width: 6px; height: 6px; border-radius: 99px; background: var(--accent); }
  .ticks b { color: var(--ink-1); font-weight: 620; }

  /* hero */
  .hero { position: relative; padding: 56px 0 80px; overflow: hidden; }
  .glow {
    /* The one ambient element (§6.4): a bloom that breathes at 0.6 Hz for
       30 s after arrival, then stays still. */
    position: absolute; left: 50%; top: -10%; width: 900px; height: 700px; margin-left: -450px; pointer-events: none;
    background: radial-gradient(closest-side, var(--accent-wash), transparent 70%);
    animation: bloom 1667ms var(--ease-breath) 18 alternate;
  }
  @keyframes bloom { to { transform: scale(1.06); opacity: 0.75; } }
  :global(:root[data-hidden='1']) .glow { animation-play-state: paused; }
  .hero-in { position: relative; display: grid; gap: 40px; align-items: center; }
  @media (min-width: 960px) { .hero-in { grid-template-columns: 1fr 1.05fr; gap: 48px; } .hero { padding: 88px 0 104px; } }
  .badge { display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 10px; border-radius: 99px; border: 1px solid var(--hairline); font-size: 12.5px; color: var(--ink-2); }
  .badge .dot { width: 6px; height: 6px; border-radius: 99px; background: var(--ok); }
  h1 { font-size: clamp(34px, 6.2vw, 58px); line-height: 1.05; font-weight: 720; letter-spacing: -0.035em; margin: 18px 0 18px; }
  .lit { color: var(--accent-ink); }
  .sub { font-size: clamp(16px, 2vw, 18.5px); color: var(--ink-2); line-height: 1.6; max-width: 40ch; }
  .sub em { font-style: normal; color: var(--ink-1); font-weight: 560; }
  .cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px; }
  .note { margin-top: 14px; font-size: 13px; color: var(--ink-3); }

  /* disk */
  .seg { display: inline-flex; gap: 2px; padding: 3px; border-radius: 10px; background: var(--surface-sunk); margin-bottom: 12px; }
  .seg button { height: 30px; padding: 0 14px; border-radius: 8px; font-size: 13.5px; color: var(--ink-3); cursor: pointer; }
  .seg button[aria-checked='true'], .seg button[aria-selected='true'] { background: var(--surface-2); color: var(--ink-1); box-shadow: var(--elev-1); }
  .file { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); overflow: hidden; animation: arrive var(--spring-gentle-ms) var(--spring-gentle); min-height: 330px; }
  @keyframes arrive { from { opacity: 0; transform: translateY(4px); } }
  .fname { font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-3); padding: 9px 14px; border-bottom: 1px solid var(--hairline-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .read { padding: 18px 22px; font-size: 15px; }
  .read h3 { font-size: 1.5em; font-weight: 680; letter-spacing: -0.02em; padding-bottom: 6px; border-bottom: 1px solid var(--hairline-soft); }
  .tags { display: flex; gap: 6px; margin: 10px 0; }
  .tags span { font-size: 12px; padding: 1px 8px; border-radius: 99px; border: 1px solid color-mix(in oklch, var(--color-secondary) 55%, transparent); color: var(--ink-2); }
  .tags span + span { border-color: color-mix(in oklch, var(--color-accent) 55%, transparent); }
  .co { padding: 8px 12px; border-radius: 8px; border-left: 3px solid var(--ok); background: color-mix(in oklch, var(--ok) 6%, transparent); margin: 10px 0; }
  .co b { color: color-mix(in oklch, var(--ok) 70%, var(--ink-1)); margin-right: 6px; }
  .read ul { display: grid; gap: 6px; }
  .read li { display: flex; align-items: center; gap: 8px; }
  .read s { color: var(--ink-3); text-decoration-color: var(--ink-4); }
  .cb { width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid var(--ink-3); flex: none; }
  .cb.done { background: var(--accent); border-color: var(--accent); }
  .due { font-size: 12px; color: var(--ink-3); }
  .read a { text-decoration: underline dotted; text-underline-offset: 3px; }
  .src { margin: 0; padding: 16px 18px; font-size: 12.8px; line-height: 1.65; color: var(--ink-1); white-space: pre-wrap; }
  .src .fm { color: var(--ink-3); }
  .src .h, .src .k { color: var(--accent-ink); }

  /* keys */
  .keys { display: grid; gap: 10px; margin-top: 6px; }
  .keys div { display: grid; grid-template-columns: 128px 1fr; gap: 12px; align-items: center; font-size: 14.5px; }
  .keys dt { display: flex; gap: 4px; }
  .keys dd { color: var(--ink-2); }
  .rev > :first-child { order: 2; }
  @media (min-width: 960px) { .rev > :first-child { order: 0; } }

  /* views */
  .views { margin: 8px 0 18px; }
  .viewpanel { max-width: 860px; }
  .arrive { animation: arrive var(--spring-gentle-ms) var(--spring-gentle); }
  .hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }
  .hint code { font-size: 11.5px; }
  .kbd-hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); display: flex; gap: 6px; align-items: center; }

  /* download */
  .dl { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); margin-bottom: 18px; }
  .asset {
    display: grid; gap: 2px; padding: 14px 16px; border-radius: 12px; background: var(--color-background); box-shadow: var(--elev-1); color: var(--ink-1);
    transition: transform var(--spring-snappy-ms) var(--spring-snappy), box-shadow var(--dur-fade) var(--ease);
  }
  .asset:hover { text-decoration: none; transform: translateY(-2px); box-shadow: var(--elev-2); }
  .asset:active { transform: scale(0.985); }
  .os { font-weight: 650; }
  .what { font-size: 13px; color: var(--ink-2); }
  .asset .fn { font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-3); overflow-wrap: anywhere; margin-top: 4px; }
  .rel { margin-top: 16px; font-size: 14px; color: var(--ink-3); }

  .end { padding: 96px 0 40px; }
  .center { text-align: center; }
  .center h2, .center .lede { margin-left: auto; margin-right: auto; }
  .center .cta { justify-content: center; }

  @media (max-width: 520px) {
    .sec { padding: 64px 0; }
    .keys div { grid-template-columns: 1fr; gap: 4px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow, .file, .arrive { animation: none; }
  }
</style>
