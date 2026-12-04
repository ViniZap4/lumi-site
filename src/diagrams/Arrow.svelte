<svelte:options namespace="svg" />
<script lang="ts">
  // A polyline with a drawn head (no <marker>, so ids never clash).
  let {
    pts, acc = false, dash = false, both = false, label = '', lx, ly, anchor = 'middle', step,
  }: { pts: [number, number][]; acc?: boolean; dash?: boolean; both?: boolean; label?: string; lx?: number; ly?: number; anchor?: 'start' | 'middle' | 'end'; step?: number } = $props();

  function head(a: [number, number], b: [number, number]): string {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const s = 7;
    const p1 = [b[0] - s * Math.cos(ang - 0.42), b[1] - s * Math.sin(ang - 0.42)];
    const p2 = [b[0] - s * Math.cos(ang + 0.42), b[1] - s * Math.sin(ang + 0.42)];
    return `${b[0]},${b[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`;
  }
  const d = $derived('M' + pts.map((p) => p.join(',')).join(' L'));
  const len = $derived(pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0));
</script>

<g data-step={step} style:--i={step} style:--len={len}>
  <path {d} class="ln" class:acc class:dash pathLength={dash ? undefined : len} />
  <polygon points={head(pts[pts.length - 2], pts[pts.length - 1])} class="ah" class:acc />
  {#if both}<polygon points={head(pts[1], pts[0])} class="ah" class:acc />{/if}
  {#if label}
    <text x={lx ?? (pts[0][0] + pts[pts.length - 1][0]) / 2} y={ly ?? (pts[0][1] + pts[pts.length - 1][1]) / 2} text-anchor={anchor} class="lbl">{label}</text>
  {/if}
</g>
