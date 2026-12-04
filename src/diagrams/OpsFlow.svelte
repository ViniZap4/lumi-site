<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.ops); // DocsView loads it before the page
</script>

<svg class="dg" viewBox="0 0 480 470" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={110} y={8} w={260} h={52} title="card.move" sub={[t.moveSub]} mono step={0} />
  <Arrow pts={[[240, 60], [240, 86]]} step={1} />
  <Box x={70} y={86} w={340} h={56} cls="hi" title="plan(text, args, ctx)" sub={[t.planSub]} mono step={1} />
  <Arrow pts={[[240, 142], [240, 168]]} step={2} />
  <Box x={70} y={168} w={340} h={52} title={"{ edits, inverse, result }"} sub={[t.editsSub]} mono step={2} />

  <Arrow pts={[[160, 220], [120, 256]]} acc step={3} label={t.live} lx={130} ly={240} anchor="end" />
  <Arrow pts={[[320, 220], [360, 256]]} step={3} label={t.noSession} lx={350} ly={240} anchor="start" />

  <Box x={8} y={256} w={224} h={84} cls="ok" title={t.liveClient} sub={t.liveSub} step={4} />
  <Box x={248} y={256} w={224} h={84} title="POST /ops (executor)" sub={t.execSub} step={4} />
  <Arrow pts={[[360, 340], [360, 368]]} step={5} />
  <Box x={248} y={368} w={224} h={58} title="changeset" sub={t.csSub} step={5} />
  <Arrow pts={[[248, 397], [200, 397]]} acc step={6} />
  <Box x={8} y={368} w={192} h={58} cls="hi" title={t.undo} sub={['POST /changesets/:id/revert']} step={6} />
  <text x={240} y={454} text-anchor="middle" class="sub">{t.foot}</text>
</svg>
