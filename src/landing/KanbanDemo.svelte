<script lang="ts">
  import { tick } from 'svelte';
  import { inview, reducedMotion } from '../lib/motion.ts';

  // A board that is a markdown file. Once on view, one card travels to
  // "Feito" (lift 1.04, a lean, lands on bouncy; neighbours make room on
  // glide; the lane count rolls). Click a card, or focus it and press
  // H / L, to move it yourself.

  type Card = { id: string; text: string; due?: string };
  const cards: Record<string, Card> = {
    a: { id: 'a', text: 'Gravar o vídeo da demo', due: '12 dez' },
    b: { id: 'b', text: 'Revisar a página de docs' },
    c: { id: 'c', text: 'Escrever o anúncio', due: '10 dez' },
    d: { id: 'd', text: 'Fechar a lista de mudanças' },
    e: { id: 'e', text: 'Testar o modo offline' },
  };
  let lanes = $state([
    { title: 'A fazer', ids: ['a', 'b'] },
    { title: 'Fazendo', ids: ['c'] },
    { title: 'Feito', ids: ['d', 'e'] },
  ]);
  let board: HTMLDivElement | undefined = $state();
  let played = false;

  function easing(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(`--spring-${name}`).trim() || 'ease-out';
  }

  async function moveCard(id: string, dir: 1 | -1, user = true) {
    const from = lanes.findIndex((l) => l.ids.includes(id));
    const to = from + dir;
    if (to < 0 || to >= lanes.length) return;
    const els = [...(board?.querySelectorAll<HTMLElement>('[data-card]') ?? [])];
    const before = new Map(els.map((el) => [el.dataset.card!, el.getBoundingClientRect()]));
    lanes[from].ids = lanes[from].ids.filter((x) => x !== id);
    lanes[to].ids = [id, ...lanes[to].ids];
    await tick();
    const moved = board?.querySelector<HTMLElement>(`[data-card="${id}"]`);
    if (user) moved?.focus({ preventScroll: true });
    if (reducedMotion() || !board) return;
    for (const el of board.querySelectorAll<HTMLElement>('[data-card]')) {
      const a = before.get(el.dataset.card!);
      if (!a) continue;
      const b = el.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (!dx && !dy) continue;
      if (el.dataset.card === id) {
        const lean = Math.max(-6, Math.min(6, dx / -30));
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(1)` },
            { transform: `translate(${dx * 0.92}px, ${dy * 0.92 - 6}px) scale(1.04) rotate(${lean}deg)`, offset: 0.12 },
            { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
          ],
          { duration: 560, easing: easing('bouncy') },
        );
      } else {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 480, easing: easing('glide') });
      }
    }
  }

  function onKey(e: KeyboardEvent, id: string) {
    if (e.key === 'L' || (e.shiftKey && e.key === 'ArrowRight')) moveCard(id, 1);
    else if (e.key === 'H' || (e.shiftKey && e.key === 'ArrowLeft')) moveCard(id, -1);
    else return;
    e.preventDefault();
  }
  function onClick(id: string) {
    const from = lanes.findIndex((l) => l.ids.includes(id));
    moveCard(id, from === lanes.length - 1 ? -1 : 1);
  }
  function play() {
    if (played) return;
    played = true;
    setTimeout(() => moveCard('c', 1, false), 700);
  }
</script>

<div class="kb" bind:this={board} use:inview={{ enter: play, threshold: 0.6 }}>
  {#each lanes as lane, li (lane.title)}
    <section class="lane" aria-label="{lane.title}, {lane.ids.length} cartões">
      <header><span>{lane.title}</span><span class="n">{#key lane.ids.length}<span class="roll">{lane.ids.length}</span>{/key}</span></header>
      {#each lane.ids as id (id)}
        <button class="card" class:done={li === lanes.length - 1} data-card={id} onclick={() => onClick(id)} onkeydown={(e) => onKey(e, id)}>
          <span class="tx">{cards[id].text}</span>
          {#if cards[id].due}<span class="due"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="2" /><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" /></svg>{cards[id].due}</span>{/if}
        </button>
      {/each}
    </section>
  {/each}
</div>
<p class="hint">Clique num cartão, ou foque e use <kbd>H</kbd> <kbd>L</kbd>. No disco: <code>## Feito</code> e <code>- [x] …</code></p>

<style>
  .kb { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .lane { background: var(--surface-sunk); border-radius: 12px; padding: 8px; min-height: 250px; display: flex; flex-direction: column; gap: 8px; }
  header { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--ink-2); padding: 2px 4px; }
  .n { color: var(--ink-3); font-variant-numeric: tabular-nums; overflow: hidden; height: 1.3em; }
  .roll { display: inline-block; animation: roll var(--spring-snappy-ms) var(--spring-snappy); }
  @keyframes roll { from { transform: translateY(-100%); opacity: 0; } }
  .card {
    display: flex; flex-direction: column; gap: 6px; text-align: left; padding: 10px; border-radius: 9px;
    background: var(--surface-1); box-shadow: var(--elev-1); font-size: 13px; line-height: 1.35; color: var(--ink-1); cursor: pointer;
    transition: transform var(--spring-snappy-ms) var(--spring-snappy), box-shadow var(--dur-fade) var(--ease);
  }
  :global(:root[data-theme='light']) .card { background: var(--color-overlay-bg); }
  .card:hover { transform: translateY(-1px); box-shadow: var(--elev-2); }
  .card:active { transform: scale(0.985); }
  .card.done .tx { color: var(--ink-3); text-decoration: line-through; text-decoration-color: var(--ink-4); }
  .due { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: var(--ink-3); }
  .due svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.25; stroke-linecap: round; }
  .hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }
  .hint code { font-size: 11.5px; padding: 1px 4px; border-radius: 4px; background: var(--surface-2); color: var(--ink-2); }
  @media (max-width: 520px) { .card { font-size: 12px; padding: 8px; } .lane { padding: 6px; min-height: 330px; } .kb { gap: 6px; } }
  @media (prefers-reduced-motion: reduce) { .roll { animation: none; } }
</style>
