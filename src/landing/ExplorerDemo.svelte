<script lang="ts">
  import { Spring } from '../lib/motion.ts';

  // A mini floating explorer you drive with the real keys: j/k move the
  // lamp (glide spring, stretched by speed), l/Enter go in, h goes up,
  // gg/G jump, `-` closes and reopens it. Only while focused: the page's
  // own keys are never taken.

  type Node = { name: string; kids?: Node[]; text?: string };
  const tree: Node[] = [
    { name: 'Diário', kids: [{ name: '2026-12-03', text: 'Revisei o roteiro da demo. Amanhã: gravar.' }, { name: '2026-12-04', text: '- [ ] gravar o vídeo ⏳ 2026-12-04' }] },
    { name: 'Projetos', kids: [{ name: 'Lançamento', text: 'lumi: project · key: LAN · status: ativo' }, { name: 'Quadro', text: 'kanban-plugin: board — A fazer · Fazendo · Feito' }, { name: 'Mapa.canvas', text: '{ "nodes": [ … ], "edges": [ … ] }' }] },
    { name: 'reuniões', kids: [{ name: 'Lançamento da v1', text: 'Notas da reunião de terça. Cada pessoa tem o mesmo arquivo .md no próprio disco.' }, { name: 'Retro de novembro', text: 'O que foi bem: o modo offline. A melhorar: a ajuda.' }] },
    { name: 'Modelos', kids: [{ name: 'Diário', text: '# {{date:dddd, D [de] MMMM}}' }, { name: 'Reunião', text: '## Pauta\n- {{cursor}}' }] },
    { name: 'ideias', text: 'Um livro é só uma pasta. Abra no editor que quiser.' },
    { name: 'leituras', text: '- [x] Local-first software\n- [ ] Designing Data-Intensive Applications' },
  ];

  let path: number[] = $state([]);
  let cursor = $state(0);
  let open = $state(true);
  let focused = $state(false);
  let lastKey = '';
  let lastKeyAt = 0;
  let pressed = $state('');

  const list = $derived(path.reduce<Node[]>((l, i) => l[i].kids ?? [], tree));
  const parent = $derived(path.length ? path.slice(0, -1).reduce<Node[]>((l, i) => l[i].kids ?? [], tree) : null);
  const sel = $derived(list[cursor]);
  const crumbs = $derived(['Equipe', ...path.map((_, d) => pathName(d))]);

  function pathName(d: number): string {
    let l = tree;
    let n: Node = tree[0];
    for (let k = 0; k <= d; k++) {
      n = l[path[k]];
      l = n.kids ?? [];
    }
    return n.name;
  }

  let lamp: HTMLDivElement | undefined = $state();
  let col: HTMLDivElement | undefined = $state();
  const ROW = 30;
  const lampY = new Spring(0, (y) => {
    if (!lamp) return;
    const stretch = Math.min(1.55, 1 + Math.abs(lampY.v) / 2600);
    lamp.style.transform = `translateY(${y}px) scaleY(${stretch.toFixed(3)})`;
  });
  const colX = new Spring(0, (x) => {
    if (col) col.style.transform = x ? `translateX(${x}px)` : '';
  });

  function move(to: number) {
    cursor = Math.max(0, Math.min(list.length - 1, to));
    lampY.set(cursor * ROW, 'glide');
  }
  function enter() {
    if (!sel?.kids) return;
    path = [...path, cursor];
    cursor = 0;
    lampY.jump(0);
    colX.jump(28);
    colX.set(0, 'glide');
  }
  function up() {
    if (!path.length) return;
    const back = path[path.length - 1];
    path = path.slice(0, -1);
    cursor = back;
    lampY.jump(back * ROW);
    colX.jump(-28);
    colX.set(0, 'glide');
  }

  function onKey(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    const now = performance.now();
    let handled = true;
    if (k === '-') open = !open;
    else if (!open) handled = false;
    else if (k === 'j' || k === 'ArrowDown') move(cursor + 1);
    else if (k === 'k' || k === 'ArrowUp') move(cursor - 1);
    else if (k === 'l' || k === 'Enter' || k === 'ArrowRight') enter();
    else if (k === 'h' || k === 'ArrowLeft' || k === 'Backspace') up();
    else if (k === 'G') move(list.length - 1);
    else if (k === 'g' && lastKey === 'g' && now - lastKeyAt < 800) move(0);
    else if (k === 'g') handled = true;
    else handled = false;
    if (handled) {
      e.preventDefault();
      pressed = k === ' ' ? 'Space' : k;
    }
    lastKey = k;
    lastKeyAt = now;
  }
  function clickRow(i: number) {
    if (i === cursor) enter();
    else move(i);
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
  class="ex"
  role="application"
  aria-roledescription="explorador de demonstração"
  aria-label="Explorador de demonstração. Use j e k para mover, l para entrar, h para voltar, hífen para fechar."
  tabindex="0"
  onkeydown={onKey}
  onfocus={() => (focused = true)}
  onblur={() => (focused = false)}
>
  <div class="behind" aria-hidden="true">
    <div class="ln w70"></div><div class="ln w90"></div><div class="ln w60"></div><div class="ln w80"></div><div class="ln w40"></div>
  </div>
  {#if open}
    <div class="panel">
      <div class="crumbs">{crumbs.join(' / ')}</div>
      <div class="cols">
        <div class="col parent" aria-hidden="true">
          {#if parent}
            {#each parent as n, i (n.name)}
              <div class="row" class:cur={i === path[path.length - 1]}>{n.kids ? '▸ ' : ''}{n.name}</div>
            {/each}
          {:else}
            <div class="row cur">Equipe</div>
          {/if}
        </div>
        <div class="col main" bind:this={col}>
          <div class="lamp" bind:this={lamp} aria-hidden="true"></div>
          {#each list as n, i (n.name)}
            <button class="row" class:cur={i === cursor} tabindex="-1" onclick={() => clickRow(i)}>
              <span class="ic" aria-hidden="true">{n.kids ? '▸' : n.name.endsWith('.canvas') ? '◇' : '·'}</span>{n.name}
            </button>
          {/each}
        </div>
        <div class="col preview" aria-live="polite">
          {#if sel?.kids}
            {#each sel.kids as n (n.name)}<div class="row dim">{n.kids ? '▸ ' : ''}{n.name}</div>{/each}
          {:else if sel}
            <div class="pt">{sel.name}</div>
            <p>{sel.text}</p>
          {/if}
        </div>
      </div>
    </div>
  {:else}
    <div class="closed">Explorador fechado. <kbd>-</kbd> abre de novo.</div>
  {/if}
  <div class="legend" aria-hidden="true">
    {#if focused}
      <span class:hit={pressed === 'j' || pressed === 'k'}><kbd>j</kbd><kbd>k</kbd> mover</span>
      <span class:hit={pressed === 'l'}><kbd>l</kbd> entrar</span>
      <span class:hit={pressed === 'h'}><kbd>h</kbd> voltar</span>
      <span class:hit={pressed === '-'}><kbd>-</kbd> fechar</span>
    {:else}
      <span>Clique aqui e use <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd> <kbd>h</kbd></span>
    {/if}
  </div>
</div>

<style>
  .ex {
    position: relative; border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2);
    padding: 18px; min-height: 330px; overflow: hidden; outline: none;
  }
  .ex:focus-visible { box-shadow: var(--elev-2), 0 0 0 2px var(--ring); }
  .behind { display: grid; gap: 12px; padding: 8px 6px; opacity: 0.5; }
  .behind .ln { height: 9px; border-radius: 5px; background: var(--surface-2); }
  .w70 { width: 70%; } .w90 { width: 90%; } .w60 { width: 60%; } .w80 { width: 80%; } .w40 { width: 40%; }
  .panel {
    position: absolute; inset: 14px 14px 46px; border-radius: 14px; padding: 8px;
    background: var(--glass-bg-strong); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--elev-3), var(--edge-light);
    transform-origin: 50% 0;
    animation: grow var(--spring-bouncy-ms) var(--spring-bouncy);
  }
  @keyframes grow { from { transform: scale(0.86); opacity: 0; } }
  .crumbs { font-size: 11.5px; color: var(--ink-3); padding: 2px 6px 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cols { display: grid; grid-template-columns: 0.8fr 1fr 1.2fr; gap: 6px; height: calc(100% - 24px); }
  .col { position: relative; min-width: 0; }
  .parent { opacity: 0.55; }
  .main { border-left: 1px solid var(--hairline-soft); border-right: 1px solid var(--hairline-soft); padding: 0 4px; }
  .row {
    position: relative; z-index: 1; display: flex; align-items: center; gap: 6px; width: 100%; height: 30px; padding: 0 8px;
    font-size: 13px; color: var(--ink-2); border-radius: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: left;
    cursor: pointer;
  }
  .row.cur { color: var(--ink-1); font-weight: 560; }
  .parent .row.cur { background: var(--surface-2); }
  .row.dim { color: var(--ink-3); cursor: default; }
  .ic { width: 10px; color: var(--ink-3); flex: none; }
  .lamp {
    position: absolute; left: 4px; right: 4px; top: 0; height: 30px; border-radius: 8px; z-index: 0;
    background: var(--accent-wash); box-shadow: inset 2px 0 0 var(--accent);
    transform-origin: 50% 50%; will-change: transform;
  }
  .preview { padding: 4px 8px; font-size: 12.5px; color: var(--ink-2); overflow: hidden; }
  .preview .pt { font-weight: 650; color: var(--ink-1); margin: 4px 0 6px; }
  .preview p { white-space: pre-line; line-height: 1.5; }
  .closed { position: absolute; inset: 0 0 40px; display: grid; place-items: center; font-size: 13px; color: var(--ink-3); }
  .legend {
    position: absolute; left: 0; right: 0; bottom: 0; height: 40px; display: flex; gap: 14px; align-items: center; justify-content: center;
    font-size: 12px; color: var(--ink-3); border-top: 1px solid var(--hairline-soft);
  }
  .legend span { display: inline-flex; align-items: center; gap: 4px; transition: color var(--dur-fade) var(--ease); }
  .legend .hit { color: var(--ink-1); }
  @media (max-width: 560px) {
    .cols { grid-template-columns: 1fr 1fr; }
    .parent { display: none; }
    .main { border-left: 0; }
    .legend { gap: 8px; font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) { .panel { animation: none; } }
</style>
