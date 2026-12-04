<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.m.diagrams.arch);
</script>

<svg class="dg" viewBox="0 0 480 384" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={8} y={8} w={146} h={54} title="Web" sub={['Svelte 5 · Yjs']} step={0} />
  <Box x={167} y={8} w={146} h={54} title="Mac" sub={['SwiftUI · yswift']} step={0} />
  <Box x={326} y={8} w={146} h={54} title={t.terminal} sub={['Go · Bubbletea']} step={0} />

  <Arrow pts={[[81, 62], [81, 96], [150, 132]]} both acc step={1} label="WS + REST + SSE" lx={86} ly={86} anchor="start" />
  <Arrow pts={[[240, 62], [240, 132]]} both acc step={1} />
  <Arrow pts={[[399, 62], [399, 96], [330, 132]]} both step={1} label="REST /diff + SSE" lx={394} ly={86} anchor="end" />

  <Box x={60} y={132} w={360} h={66} cls="hi" title="lumi-server" sub={t.serverSub} step={2} />

  <Arrow pts={[[150, 198], [96, 262]]} both step={3} label={t.yjsState} lx={110} ly={226} anchor="end" />
  <Arrow pts={[[300, 198], [356, 262]]} acc step={3} label={t.mirrors} lx={340} ly={226} anchor="start" />
  <Arrow pts={[[316, 262], [262, 198]]} dash step={3} label="fswatch" lx={276} ly={244} anchor="end" />

  <Box x={8} y={262} w={176} h={66} title="Postgres" sub={t.pgSub} step={4} />
  <Box x={274} y={262} w={198} h={66} cls="ok" title={t.disk} sub={t.diskSub} step={4} />

  <rect x={8} y={344} width={464} height={32} rx={8} class="box dash" />
  <text x={240} y={364} text-anchor="middle" class="sub">{t.federation}</text>
</svg>
