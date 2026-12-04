<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.offline); // DocsView loads it before the page
</script>

<svg class="dg" viewBox="0 0 480 464" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={110} y={8} w={260} h={50} cls="hi" title={t.first} sub={[t.firstSub]} step={0} />
  <Arrow pts={[[240, 58], [240, 86]]} step={1} />
  <Box x={110} y={86} w={260} h={58} title={t.noNet} sub={t.noNetSub} step={1} />
  <Arrow pts={[[240, 144], [240, 172]]} step={2} />
  <Box x={110} y={172} w={260} h={50} title={t.back} sub={[t.backSub]} step={2} />
  <Arrow pts={[[240, 222], [240, 248]]} step={3} />
  <g data-step={3} style:--i={3}>
    <polygon points="240,248 330,282 240,316 150,282" class="box warn" />
    <text x={240} y={279} text-anchor="middle" font-weight="620">crdt_epoch</text>
    <text x={240} y={295} text-anchor="middle" class="sub">{t.same}</text>
  </g>
  <Arrow pts={[[150, 282], [84, 282], [84, 344]]} acc step={4} label={t.yes} lx={112} ly={274} />
  <Arrow pts={[[330, 282], [396, 282], [396, 344]]} step={4} label={t.no} lx={366} ly={274} />
  <Box x={8} y={344} w={222} h={66} cls="ok" title={t.merge} sub={t.mergeSub} step={5} />
  <Box x={250} y={344} w={222} h={66} cls="warn" title={t.never} sub={t.neverSub} step={5} />
  <text x={240} y={434} text-anchor="middle" class="sub">{t.foot1}</text>
  <text x={240} y={450} text-anchor="middle" class="sub">{t.foot2}</text>
</svg>
