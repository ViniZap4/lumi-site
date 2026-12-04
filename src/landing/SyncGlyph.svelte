<script lang="ts">
  // The sync glyph (DESIGN-LANGUAGE §8.5): no text while all is well,
  // breathes only while bytes are in flight, one ring on a remote
  // change, one exhale when the local replica is saved.
  import { i18n } from '../i18n/i18n.svelte.ts';
  let {
    status = 'ok',
    pending = 0,
    ring = 0,
    exhale = 0,
  }: { status?: 'ok' | 'syncing' | 'offline'; pending?: number; ring?: number; exhale?: number } = $props();

  let ringEl: HTMLSpanElement | undefined = $state();
  let dotEl: HTMLSpanElement | undefined = $state();

  function play(el: HTMLElement | undefined, frames: Keyframe[], ms: number, easing: string) {
    if (!el || !el.animate) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 100 });
      return;
    }
    el.animate(frames, { duration: ms, easing });
  }
  $effect(() => {
    if (ring) {
      play(ringEl, [{ transform: 'scale(1)', opacity: 0.7 }, { transform: 'scale(2.6)', opacity: 0 }], 900, 'cubic-bezier(0.16, 1, 0.3, 1)');
      play(dotEl, [{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 320, 'linear(0, 0.066, 0.211, 0.381, 0.544, 0.684, 0.795, 0.878, 0.936, 0.974, 0.998, 1.01, 1.016, 1.017, 1.015, 1.013, 1.01, 1.007, 1.005, 1.003, 1.002, 1)');
    }
  });
  $effect(() => {
    if (exhale) play(dotEl, [{ transform: 'scale(1)' }, { transform: 'scale(0.85)' }, { transform: 'scale(1)' }], 690, 'ease-in-out');
  });
  const U = $derived(i18n.m.ui);
  const label = $derived(
    status === 'offline' ? (pending ? `${U.offline} · ${U.pending(pending)}` : U.offline) : pending ? U.pending(pending) : '',
  );
</script>

<span class="sg" data-status={status} data-pending={pending > 0 || undefined} role="status" aria-label={label || (status === 'syncing' ? U.syncing : U.synced)}>
  <span class="wrap">
    <span class="ring" bind:this={ringEl}></span>
    <span class="dot" bind:this={dotEl}></span>
  </span>
  {#if label}<span class="t">{label}</span>{/if}
</span>

<style>
  .sg { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
  .wrap { position: relative; width: 8px; height: 8px; }
  .dot, .ring { position: absolute; inset: 0; border-radius: 99px; }
  .dot { background: var(--ink-4); }
  .ring { border: 1px solid var(--accent); opacity: 0; }
  [data-status='syncing'] .dot { background: var(--ink-3); animation: breath 1600ms var(--ease-breath) infinite; }
  [data-status='offline'] .dot { background: transparent; box-shadow: inset 0 0 0 1.5px var(--ink-3); }
  [data-pending] .dot { box-shadow: 0 0 0 1.5px var(--color-warning); }
  .t { white-space: nowrap; }
  @keyframes breath { 50% { opacity: 0.35; transform: scale(0.8); } }
  :global(:root[data-hidden='1']) .dot { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) { [data-status='syncing'] .dot { animation: none; } }
</style>
