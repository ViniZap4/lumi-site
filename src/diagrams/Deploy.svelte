<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.deploy); // DocsView loads it before the page
</script>

<svg class="dg" viewBox="0 0 480 486" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={90} y={8} w={300} h={50} title={t.devices} sub={[t.devicesSub]} step={0} />
  <Arrow pts={[[150, 58], [96, 108]]} acc step={1} />
  <Arrow pts={[[240, 58], [240, 108]]} acc step={1} />
  <Arrow pts={[[330, 58], [384, 108]]} acc step={1} />
  <text x={250} y={90} class="lbl" data-step={1} style:--i={1}>tailnet</text>

  <rect x={6} y={100} width={468} height={370} rx={14} class="box dash" />
  <text x={20} y={124} font-weight="620" class="mono" data-step={2} style:--i={2}>docker compose</text>
  <text x={460} y={124} text-anchor="end" class="sub" data-step={2} style:--i={2}>{t.noPorts}</text>

  {#each [['web', 'nginx :80', 18], ['API', 'lumi-server :8080', 166], ['admin', t.panel, 314]] as [name, s, x], i (name)}
    <g data-step={2} style:--i={2}>
      <rect x={Number(x)} y={138} width={148} height={26} rx={7} class="box alt" />
      <text x={Number(x) + 74} y={155} text-anchor="middle" class="sub">{t.sidecar}</text>
    </g>
    <Box x={Number(x)} y={170} w={148} h={54} cls={i === 1 ? 'hi' : ''} title={String(name)} sub={[String(s)]} step={3} />
  {/each}
  <Arrow pts={[[240, 224], [240, 254], [120, 254], [120, 280]]} step={4} />
  <Arrow pts={[[240, 254], [360, 254], [360, 280]]} acc step={4} />
  <Arrow pts={[[314, 197], [240, 197]]} dash step={4} />
  <text x={277} y={190} text-anchor="middle" class="lbl" data-step={4} style:--i={4}>:8081</text>

  <Box x={30} y={280} w={180} h={58} title="Postgres 16" sub={[t.internal]} step={5} />
  <Box x={270} y={280} w={180} h={58} cls="ok" title="volume vaults" sub={[t.volumeSub]} step={5} />
  <Arrow pts={[[120, 338], [200, 380]]} dash step={6} />
  <Arrow pts={[[360, 338], [280, 380]]} dash step={6} />
  <Box x={140} y={380} w={200} h={70} cls="warn" title={t.backup} sub={t.backupSub} step={6} />
</svg>
