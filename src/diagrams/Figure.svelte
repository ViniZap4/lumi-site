<script lang="ts">
  import type { Snippet } from 'svelte';
  import { inview } from '../lib/motion.ts';
  // A diagram frame. `play` makes its steps light up in order the first
  // time it scrolls into view (opacity + line draw only; nothing moves
  // under reduced motion, everything is simply visible).
  let { caption = '', play = false, max = 560, children }: { caption?: string; play?: boolean; max?: number; children: Snippet } = $props();
</script>

<figure class="fig" class:play use:inview={{ threshold: 0.3 }}>
  <div class="frame" style:--max="{max}px">{@render children()}</div>
  {#if caption}<figcaption>{caption}</figcaption>{/if}
</figure>

<style>
  .frame :global(svg) { max-width: var(--max); }
  /* Phones: keep diagram text legible (≥ ~10px) and let the figure
     scroll sideways inside its frame instead of shrinking. */
  @media (max-width: 520px) {
    .frame { overflow-x: auto; padding: 12px 8px; -webkit-overflow-scrolling: touch; }
    .frame :global(svg) { min-width: 400px; }
  }
  /* Steps (Box/Arrow with `step`) wait dim, then light up in order. */
  .play :global([data-step]) { opacity: 0.18; transition: opacity 260ms var(--ease) calc(var(--i) * 220ms); }
  .play :global([data-step] .ln:not(.dash)) {
    stroke-dasharray: var(--len) var(--len); stroke-dashoffset: var(--len);
    transition: stroke-dashoffset 320ms var(--ease) calc(var(--i) * 220ms);
  }
  .play:global([data-seen]) :global([data-step]) { opacity: 1; }
  .play:global([data-seen]) :global([data-step] .ln) { stroke-dashoffset: 0; }
  @media (prefers-reduced-motion: reduce) {
    .play :global([data-step]) { opacity: 1; transition: none; }
    .play :global([data-step] .ln:not(.dash)) { stroke-dasharray: none; stroke-dashoffset: 0; }
  }
</style>
