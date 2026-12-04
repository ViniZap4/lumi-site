<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const uid = $props.id();
  const t = $derived(i18n.dd!.books); // DocsView loads it before the page
  const rows = $derived<[string, string, string, boolean][]>([
    [t.personal, t.local, t.folder, false],
    [t.team, t.bound, `ana @ ${t.home}`, true],
    [t.client, t.bound, `ana @ ${t.work}`, true],
  ]);
</script>

<svg class="dg" viewBox="0 0 480 452" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">{t.title}</title>
  <desc id="{uid}-d">{t.desc}</desc>

  <rect x={6} y={6} width={468} height={168} rx={14} class="box dash" />
  <text x={20} y={28} font-weight="620">{t.device}</text>
  <text x={460} y={28} text-anchor="end" class="sub mono">~/.config/lumi/books.yaml</text>
  {#each rows as [name, kind, who, bound], i (i)}
    {@const y = 42 + i * 42}
    <g data-step={i} style:--i={i}>
      <rect x={18} y={y} width={444} height={34} rx={8} class="box" class:hi={bound} />
      {#if bound}<circle cx={36} cy={y + 17} r={4} class="dot" />{:else}<path d="M30 {y + 12}h5l2 2h7v9h-14z" fill="none" stroke="currentColor" class="ln" />{/if}
      <text x={52} y={y + 21} font-weight="600">{name}</text>
      <text x={150} y={y + 21} class="sub">{kind}</text>
      <text x={448} y={y + 21} text-anchor="end" class="sub mono">{who}</text>
    </g>
  {/each}

  <Arrow pts={[[120, 174], [120, 212]]} acc both step={3} label={t.team} lx={128} ly={198} anchor="start" />
  <Arrow pts={[[380, 174], [380, 212]]} acc both step={3} label={t.client} lx={388} ly={198} anchor="start" />

  <Box x={30} y={212} w={180} h={58} cls="hi" title={t.home} sub={[t.accountTeam]} step={4} />
  <Box x={290} y={212} w={180} h={58} title={t.work} sub={[t.accountClient]} step={4} />

  <Arrow pts={[[120, 270], [120, 312]]} dash step={5} label={t.oneWay} lx={130} ly={296} anchor="start" />
  <Box x={30} y={312} w={180} h={58} cls="alt" title={t.mirrorHost} sub={[t.readOnly]} step={5} />
  <Arrow pts={[[210, 341], [290, 341]]} step={6} label={t.publishes} lx={250} ly={333} />
  <Box x={290} y={312} w={180} h={58} title="/p/<slug>" sub={t.anon} step={6} />
  <text x={240} y={402} text-anchor="middle" class="sub">{t.foot1}</text>
  <text x={240} y={420} text-anchor="middle" class="sub">{t.foot2}</text>
</svg>
