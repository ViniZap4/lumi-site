<script lang="ts">
  import TerminalPanel from './TerminalPanel.svelte';

  // One segmented switch like the apps' view token; the panel arrives on
  // the gentle spring (DESIGN-LANGUAGE §6.10 row 20, a scope change).
  const tabs = [
    { id: 'mac', label: 'Mac' },
    { id: 'web', label: 'Web' },
    { id: 'tui', label: 'Terminal' },
  ] as const;
  let tab: (typeof tabs)[number]['id'] = $state('mac');

  function onKey(e: KeyboardEvent) {
    const i = tabs.findIndex((t) => t.id === tab);
    const d = e.key === 'ArrowRight' || e.key === 'l' ? 1 : e.key === 'ArrowLeft' || e.key === 'h' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    tab = tabs[(i + d + tabs.length) % tabs.length].id;
    (e.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-tab="${tab}"]`)?.focus();
  }
</script>

<div class="cs">
  <div class="seg" role="tablist" aria-label="Clientes" tabindex="-1" onkeydown={onKey}>
    {#each tabs as t (t.id)}
      <button role="tab" id="tab-{t.id}" data-tab={t.id} aria-selected={tab === t.id} aria-controls="panel-clients" tabindex={tab === t.id ? 0 : -1} onclick={() => (tab = t.id)}>{t.label}</button>
    {/each}
  </div>

  <div class="grid" id="panel-clients" role="tabpanel" aria-labelledby="tab-{tab}">
    {#key tab}
      <div class="shot">
        {#if tab === 'mac'}
          <div class="mac" role="img" aria-label="O app do Mac: a nota ocupa a janela, sem barra de título, com a paleta de comandos aberta em vidro">
            <div class="lights"><i></i><i></i><i></i></div>
            <div class="pg">
              <div class="l t"></div><div class="l w90"></div><div class="l w70"></div><div class="l w80"></div><div class="l w50"></div>
            </div>
            <div class="palette">
              <div class="q">Space Space · <span>buscar comandos…</span></div>
              <div class="it on">Nova nota a partir de modelo <kbd>Space</kbd><kbd>n</kbd><kbd>t</kbd></div>
              <div class="it">Agenda <kbd>Space</kbd><kbd>d</kbd><kbd>a</kbd></div>
              <div class="it">Dividir na vertical <kbd>Ctrl-w</kbd><kbd>v</kbd></div>
              <div class="it">Modo zen <kbd>Space</kbd><kbd>z</kbd></div>
            </div>
            <div class="ml"><span class="pill">NORMAL</span><span>Equipe / reuniões / Lançamento da v1</span><span class="dot"></span></div>
          </div>
        {:else if tab === 'web'}
          <div class="web" role="img" aria-label="O cliente web num navegador: duas notas lado a lado em divisões, com a prévia ao vivo">
            <div class="url"><i></i><i></i><i></i><span>lumi.seu-servidor.example/#/b/…/n/…</span></div>
            <div class="split">
              <div class="pane focus"><div class="l t"></div><div class="l w90"></div><div class="l w70"></div><div class="l w80"></div><div class="l w60"></div></div>
              <div class="pane"><div class="l t w60"></div><div class="l w80"></div><div class="l w90"></div><div class="l w40"></div></div>
            </div>
            <div class="ml"><span class="pill ins">INSERIR</span><span>Equipe / Projetos / Lançamento</span><span class="peers"><b>A</b><b>B</b></span><span class="dot"></span></div>
          </div>
        {:else}
          <TerminalPanel />
        {/if}
      </div>
      <div class="facts">
        {#if tab === 'mac'}
          <h3>Mac</h3>
          <p>SwiftUI nativo, com motor vim próprio (registros, macros, objetos de texto, <code>.vimrc</code>). Edita offline com réplica local e entra na mesma conta do terminal por um link de aparelho que sempre pede sua permissão.</p>
          <ul><li>macOS 14+, Apple Silicon e Intel</li><li>Vidro nos painéis flutuantes no macOS 26</li><li>IA opcional no próprio app, desligada por padrão</li></ul>
        {:else if tab === 'web'}
          <h3>Web</h3>
          <p>Svelte 5 com CodeMirror e modo vim. Divisões, quadros, canvas, projetos e calendário, tudo carregado sob demanda. Funciona offline depois da primeira visita, com réplicas no IndexedDB.</p>
          <ul><li>Servido pelo seu próprio servidor</li><li>Leitura, ao vivo e fonte, com prévia lado a lado</li><li>Leitor público anônimo para livros publicados</li></ul>
        {:else}
          <h3>Terminal</h3>
          <p>Go com Bubbletea: explorador em colunas, markdown desenhado com calma, quadros e canvas legíveis. Edita no seu <code>$EDITOR</code> e envia com um diff de três vias, sem perder o que outra pessoa escreveu ao mesmo tempo.</p>
          <ul><li>macOS, Linux e Windows</li><li>Comandos: <code>lumi agenda</code>, <code>lumi open</code>, <code>lumi mcp</code></li><li>Mesmo mapa de teclas dos apps</li></ul>
        {/if}
      </div>
    {/key}
  </div>
</div>

<style>
  .seg { display: inline-flex; gap: 2px; padding: 3px; border-radius: 10px; background: var(--surface-sunk); margin-bottom: 18px; }
  .seg button { height: 32px; padding: 0 16px; border-radius: 8px; font-size: 14px; color: var(--ink-3); cursor: pointer; transition: color var(--dur-fade) var(--ease), background var(--dur-tap) var(--ease); }
  .seg button[aria-selected='true'] { background: var(--surface-2); color: var(--ink-1); box-shadow: var(--elev-1); }
  .grid { display: grid; gap: 28px; align-items: center; }
  @media (min-width: 900px) { .grid { grid-template-columns: 1.25fr 1fr; } }
  .shot, .facts { animation: arrive var(--spring-gentle-ms) var(--spring-gentle); }
  .facts { animation-delay: 50ms; animation-fill-mode: backwards; }
  @keyframes arrive { from { opacity: 0; transform: scale(0.985); } }
  .facts h3 { font-size: 20px; font-weight: 650; margin-bottom: 6px; }
  .facts p { color: var(--ink-2); font-size: 15px; }
  .facts ul { margin-top: 12px; display: grid; gap: 6px; font-size: 14px; color: var(--ink-2); }
  .facts li::before { content: ''; display: inline-block; width: 5px; height: 5px; border-radius: 99px; background: var(--accent); margin: 0 10px 2px 2px; }
  .facts code { font-size: 12.5px; padding: 1px 5px; border-radius: 4px; background: var(--surface-2); }

  .mac, .web { position: relative; border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-3); overflow: hidden; min-height: 300px; }
  .lights, .url { display: flex; gap: 6px; padding: 10px 12px; align-items: center; }
  .lights i, .url i { width: 10px; height: 10px; border-radius: 99px; background: var(--surface-3); }
  .lights i:nth-child(1) { background: #ff5f57; } .lights i:nth-child(2) { background: #febc2e; } .lights i:nth-child(3) { background: #28c840; }
  .url { background: var(--surface-1); border-bottom: 1px solid var(--hairline-soft); }
  .url span { margin-left: 8px; flex: 1; min-width: 0; height: 22px; display: flex; align-items: center; padding: 0 10px; border-radius: 6px; background: var(--color-background); font-size: 11.5px; color: var(--ink-3); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .pg { padding: 18px 36px; display: grid; gap: 12px; }
  .l { height: 9px; border-radius: 5px; background: var(--surface-2); width: 100%; }
  .l.t { height: 16px; width: 55%; background: var(--surface-3); margin-bottom: 6px; }
  .w90 { width: 90%; } .w80 { width: 80%; } .w70 { width: 70%; } .w60 { width: 60%; } .w50 { width: 50%; } .w40 { width: 40%; }
  .palette {
    position: absolute; left: 50%; top: 64px; width: min(86%, 380px); transform: translateX(-50%);
    border-radius: 14px; padding: 6px; background: var(--glass-bg-strong); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--elev-3), var(--edge-light); font-size: 12.5px;
  }
  .q { padding: 8px 10px; color: var(--ink-2); border-bottom: 1px solid var(--hairline-soft); margin-bottom: 4px; }
  .q span { color: var(--ink-4); }
  .it { display: flex; align-items: center; gap: 3px; padding: 6px 10px; border-radius: 8px; color: var(--ink-2); }
  .it kbd:first-of-type { margin-left: auto; }
  .it.on { background: var(--accent-wash); box-shadow: inset 2px 0 0 var(--accent); color: var(--ink-1); }
  .split { display: grid; grid-template-columns: 1fr 1fr; min-height: 220px; }
  .pane { padding: 18px; display: grid; gap: 12px; align-content: start; }
  .pane + .pane { border-left: 1px solid var(--hairline-soft); opacity: 0.82; }
  .pane.focus { box-shadow: inset 0 2px 0 var(--accent); background: linear-gradient(to bottom, var(--accent-wash), transparent 90px); }
  .ml { position: absolute; left: 0; right: 0; bottom: 0; height: 30px; display: flex; gap: 10px; align-items: center; padding: 0 12px; border-top: 1px solid var(--hairline-soft); font-size: 11.5px; color: var(--ink-3); white-space: nowrap; overflow: hidden; }
  .ml .pill { padding: 1px 7px; border-radius: 5px; font-size: 10.5px; font-weight: 650; color: var(--color-background); background: var(--mode-normal); }
  .ml .pill.ins { background: var(--mode-insert); }
  .ml .dot { margin-left: auto; width: 8px; height: 8px; border-radius: 99px; background: var(--ink-4); flex: none; }
  .peers { margin-left: auto; display: flex; gap: 2px; }
  .peers b { width: 18px; height: 18px; border-radius: 99px; display: grid; place-items: center; font-size: 10px; color: #fff; background: #c2185b; }
  .peers b + b { background: #2e7d32; }
  .peers + .dot { margin-left: 0; }
  @media (prefers-reduced-motion: reduce) { .shot, .facts { animation: none; } }
</style>
