<svelte:options namespace="svg" />
<script lang="ts">
  // A labelled box: a title and up to three sub-lines, centred.
  let {
    x, y, w, h, title = '', sub = [], cls = '', rx = 10, mono = false, step,
  }: { x: number; y: number; w: number; h: number; title?: string; sub?: string[]; cls?: string; rx?: number; mono?: boolean; step?: number } = $props();
  const lines = $derived(sub.length);
  const top = $derived(y + h / 2 - (lines * 14) / 2 + (title ? 4.5 : 9));
</script>

<g data-step={step} style:--i={step}>
  <rect {x} {y} width={w} height={h} {rx} class="box {cls}" />
  {#if title}
    <text x={x + w / 2} y={top - (lines ? 3 : 0)} text-anchor="middle" font-weight="620" class:mono>{title}</text>
  {/if}
  {#each sub as s, i (i)}
    <text x={x + w / 2} y={top + (title ? 15 : 0) + i * 14} text-anchor="middle" class="sub">{s}</text>
  {/each}
</g>
