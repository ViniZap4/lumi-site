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
  <div class="peer"><span class="disc">C</span> <b>Claude (CLI)</b> <span class="rt">ai:mcp · token lpk_… “{A.token}”</span></div>
  {#key step}
    <div class="card" data-state={step}>
      {#if step === 'ask'}
        <div class="t">{U.wants} <b>{A.book}</b></div>
        <ul>
          <li>{@html U.deleteCard(A.oldDraft, A.board)}</li>
          <li>{@html U.moveCards(A.done)}</li>
        </ul>
        <div class="why">{U.why}</div>
        <div class="act">
          <button class="btn primary" disabled={!armed} onclick={() => (step = 'ok')} onkeydown={(e) => e.key === 'Enter' && e.preventDefault()}>{U.approve}</button>
          <button class="btn" onclick={() => (step = 'no')}>{U.reject}</button>
          <span class="exp">{U.expires}</span>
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
  ul { margin: 8px 0; font-size: 13px; color: var(--ink-2); display: grid; gap: 4px; }
  .ai :global(code) { font-size: 11.5px; padding: 1px 5px; border-radius: 4px; background: var(--surface-2); color: var(--ink-1); }
  .why { font-size: 12px; color: var(--ink-3); margin-top: 6px; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
  .act { display: flex; gap: 8px; align-items: center; margin-top: 12px; flex-wrap: wrap; }
  .btn { height: 34px; font-size: 13px; }
  .btn:disabled { opacity: 0.55; cursor: default; transform: none; }
  .exp { font-size: 11.5px; color: var(--ink-3); margin-left: auto; }
  @media (prefers-reduced-motion: reduce) { .card { animation: none; } }
</style>
