<script lang="ts">
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.m.diagrams.sync);
  const C = 92;
  const S = 388;
  // [direction, label, detail, accent]
  const shape: [1 | -1 | 0, boolean][] = [[1, false], [-1, false], [1, true], [-1, false], [1, false], [-1, true], [0, true]];
  const steps = $derived(shape.map(([dir, acc], i) => [dir, t.steps[i][0], t.steps[i][1], acc] as [1 | -1 | 0, string, string, boolean]));
  const y0 = 74;
  const dy = 42;
</script>

<svg class="dg" viewBox="0 0 480 {y0 + steps.length * dy + 20}" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <g data-step={0} style:--i={0}>
    <rect x={C - 66} y={10} width={132} height={40} rx={10} class="box hi" />
    <text x={C} y={35} text-anchor="middle" font-weight="620">{t.client}</text>
    <rect x={S - 66} y={10} width={132} height={40} rx={10} class="box" />
    <text x={S} y={35} text-anchor="middle" font-weight="620">{t.server}</text>
  </g>
  <line x1={C} x2={C} y1={50} y2={y0 + steps.length * dy} class="ln dash" />
  <line x1={S} x2={S} y1={50} y2={y0 + steps.length * dy} class="ln dash" />

  {#each steps as [dir, label, detail, acc], i (i)}
    {@const y = y0 + i * dy}
    {#if dir === 0}
      <Arrow pts={[[C + 4, y + 2], [S - 4, y + 2]]} both acc step={i + 1} label={label} lx={240} ly={y - 6} />
    {:else}
      <Arrow pts={dir === 1 ? [[C + 4, y + 2], [S - 4, y + 2]] : [[S - 4, y + 2], [C + 4, y + 2]]} {acc} step={i + 1} label={label} lx={240} ly={y - 6} />
    {/if}
    {#if detail}<text x={240} y={y + 17} text-anchor="middle" class="sub" class:acc-t={acc}>{detail}</text>{/if}
  {/each}
</svg>
