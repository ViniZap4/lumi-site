<script lang="ts">
  // The confirmation card (SPEC-AI §6.3, web/Mac control surface): an
  // agent's destructive or tainted write waits here. "Aprovar" is click
  // only (Enter never approves); afterwards the change is one changeset
  // with "Desfazer alteração da IA".
  import { i18n } from '../i18n/i18n.svelte.ts';
  const U = $derived(i18n.m.ui.ai);
  const A = $derived(i18n.m.demo.ai);
  let step: 'ask' | 'ok' | 'no' | 'undone' = $state('ask');
  let armed = $state(false);
  $effect(() => {
    if (step !== 'ask') return;
    armed = false;
    const t = setTimeout(() => (armed = true), 800);
    return () => clearTimeout(t);
  });
</script>

<div class="ai">
  <div class="peer"><span class="disc">C</span> <b>{A.token}</b> <span class="rt">Claude Code (lumi mcp) · lpk_…</span></div>
  {#key step}
    <div class="card" data-state={step}>
      {#if step === 'ask'}
        <div class="t head">{U.title} <span class="exp">{U.expires}</span></div>
        <dl>
          <dt>{U.token}</dt><dd><b>{A.token}</b> · Claude Code (lumi mcp)</dd>
          <dt>{U.book}</dt><dd>{A.book}</dd>
          <dt>{U.note}</dt><dd>{A.board}</dd>
          <dt>{U.ops}</dt><dd><code>card.delete</code> <code>card.move</code></dd>
        </dl>
        <ul>{#each U.reasons as r (r)}<li>{r}</li>{/each}</ul>
        <div class="act">
          <button class="btn" onclick={() => (step = 'no')}>{U.reject}</button>
          <button class="btn primary" disabled={!armed} onclick={() => (step = 'ok')} onkeydown={(e) => e.key === 'Enter' && e.preventDefault()}>{U.approve}</button>
        </div>
      {:else if step === 'ok'}
        <div class="t">{U.applied}</div>
        <div class="why">{@html U.appliedWhy} (<kbd>g</kbd> <kbd>s</kbd>)</div>
        <div class="act"><button class="btn" onclick={() => (step = 'undone')}>{U.undo}</button></div>
      {:else if step === 'no'}
        <div class="t">{U.rejected}</div>
        <div class="act"><button class="btn" onclick={() => (step = 'ask')}>{U.again}</button></div>
      {:else}
        <div class="t">{U.undone}</div>
        <div class="why">{@html U.undoneWhy}</div>
        <div class="act"><button class="btn" onclick={() => (step = 'ask')}>{U.again}</button></div>
      {/if}
    </div>
  {/key}
</div>

<style>
  .ai { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); padding: 14px; }
  .peer { display: flex; align-items: center; gap: 8px; font-size: 13px; flex-wrap: wrap; }
  .disc { width: 20px; height: 20px; border-radius: 99px; background: #d97757; color: #fff; font-size: 11px; font-weight: 700; display: grid; place-items: center; }
  .rt { font-size: 11.5px; color: var(--ink-3); }
  .card {
    margin-top: 12px; padding: 14px; border-radius: 12px; background: var(--surface-1); box-shadow: var(--elev-2);
    animation: rise var(--spring-gentle-ms) var(--spring-gentle);
  }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } }
  .t { font-weight: 620; font-size: 14.5px; }
  ul { margin: 8px 0; padding-left: 1.1em; list-style: disc; font-size: 12.5px; color: var(--ink-2); display: grid; gap: 2px; }
  .ai :global(code) { font-size: 11.5px; padding: 1px 5px; border-radius: 4px; background: var(--surface-2); color: var(--ink-1); }
  .why { font-size: 12px; color: var(--ink-3); margin-top: 6px; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
  .act { display: flex; gap: 8px; align-items: center; margin-top: 12px; flex-wrap: wrap; }
  .btn { height: 34px; font-size: 13px; }
  .btn:disabled { opacity: 0.55; cursor: default; transform: none; }
  .head { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
  .exp { font-size: 11.5px; font-weight: 400; color: var(--ink-3); margin-left: auto; font-variant-numeric: tabular-nums; }
  dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; margin: 10px 0; font-size: 13px; }
  dt { color: var(--ink-3); }
  dd { color: var(--ink-1); min-width: 0; }
  @media (prefers-reduced-motion: reduce) { .card { animation: none; } }
</style>
