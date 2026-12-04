<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.ai); // DocsView loads it before the page
</script>

<svg class="dg" viewBox="0 0 480 520" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <Box x={90} y={8} w={300} h={52} title={t.agent} sub={['Bearer lpk_… · Lumi-Agent-Run']} step={0} />
  <Arrow pts={[[240, 60], [240, 84]]} step={1} />

  <g data-step={1} style:--i={1}>
    <circle cx={194} cy={146} r={56} class="box hi" opacity="0.9" />
    <circle cx={286} cy={146} r={56} class="box alt" opacity="0.9" />
    <circle cx={240} cy={204} r={56} class="box ok" opacity="0.9" />
    <text x={170} y={132} text-anchor="middle" font-weight="600">{t.role}</text>
    <text x={312} y={132} text-anchor="middle" font-weight="600">token</text>
    <text x={240} y={236} text-anchor="middle" font-weight="600">ai_policy</text>
    <text x={240} y={168} text-anchor="middle" font-weight="680" class="acc-t">∩</text>
  </g>
  <text x={36} y={110} class="sub" data-step={1} style:--i={1}>{t.inBook}</text>
  <text x={444} y={110} text-anchor="end" class="sub" data-step={1} style:--i={1}>read ⊂ write ⊂ destructive</text>
  <text x={444} y={226} text-anchor="end" class="sub" data-step={1} style:--i={1}>off · read · allowed</text>
  <text x={36} y={226} class="sub" data-step={1} style:--i={1}>{t.floor1}</text>
  <text x={36} y={240} class="sub" data-step={1} style:--i={1}>{t.floor2}</text>

  <Arrow pts={[[200, 262], [118, 300]]} acc step={2} label={t.plain} lx={150} ly={272} anchor="end" />
  <Arrow pts={[[280, 262], [362, 300]]} step={2} label={t.tainted} lx={330} ly={272} anchor="start" />

  <Box x={8} y={300} w={220} h={72} cls="ok" title={t.applies} sub={t.appliesSub} step={3} />
  <Box x={252} y={300} w={220} h={72} cls="warn" title="409 needs_confirmation" sub={t.confirmSub} step={3} />
  <Arrow pts={[[362, 372], [362, 400]]} step={4} />
  <Box x={252} y={400} w={220} h={66} cls="hi" title={t.person} sub={t.personSub} step={4} />
  <Arrow pts={[[252, 433], [180, 433], [118, 372]]} acc step={5} label={t.resend} lx={150} ly={452} anchor="middle" />
  <text x={240} y={500} text-anchor="middle" class="sub">{t.taintedDef}</text>
</svg>
