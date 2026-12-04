<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.keymap); // DocsView loads it before the page
  const keys = ['Space', ';', 'f', 'n', 'd', 'P', 't', 'z'];
  const groups = $derived(keys.map((k, i) => [k, t.groups[i]] as [string, string]));
</script>

<svg class="dg" viewBox="0 0 480 420" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={120} y={8} w={240} h={52} cls="hi" title="bindings.json" sub={[t.specSub]} mono step={0} />
  <Arrow pts={[[180, 60], [81, 104]]} acc step={1} />
  <Arrow pts={[[240, 60], [240, 104]]} acc step={1} />
  <Arrow pts={[[300, 60], [399, 104]]} acc step={1} />
  <Box x={8} y={104} w={146} h={50} title="Web" sub={['CodeMirror vim']} step={2} />
  <Box x={167} y={104} w={146} h={50} title="Mac" sub={[t.macSub]} step={2} />
  <Box x={326} y={104} w={146} h={50} title={t.terminal} sub={['Bubbletea']} step={2} />
  <text x={240} y={182} text-anchor="middle" class="sub" data-step={3} style:--i={3}>{t.same}</text>

  <g data-step={4} style:--i={4}>
    <rect x={60} y={200} width={360} height={204} rx={14} class="box" />
    <text x={78} y={224} font-weight="620">Space</text>
    <text x={402} y={224} text-anchor="end" class="sub">{t.after}</text>
    {#each groups as [k, label], i (k)}
      {@const col = i % 2}
      {@const row = Math.floor(i / 2)}
      {@const x = 78 + col * 172}
      {@const y = 244 + row * 38}
      <rect x={x} y={y} width={k.length > 1 ? 50 : 24} height={24} rx={4} class="box hi" />
      <text x={x + (k.length > 1 ? 25 : 12)} y={y + 16.5} text-anchor="middle" class="mono">{k}</text>
      <text x={x + (k.length > 1 ? 58 : 32)} y={y + 16.5} class="lbl">{label}</text>
    {/each}
  </g>
</svg>
