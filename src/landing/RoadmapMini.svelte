<script lang="ts">
  import { inview } from '../lib/motion.ts';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const E = i18n.m.demo.epics; // the page re-mounts on a language change
  const U = i18n.m.ui;
  const cy = i18n.m.demo.cycle;
  // A project's Roadmap view (SPEC-PROJECTS-V2): cycles as bands, epics as
  // bars, releases as diamonds. Bars grow in once on view.
  const cycles = [[`${cy} 49`, 0, 2], [`${cy} 50`, 2, 4], [`${cy} 51`, 4, 6]] as const;
  const keys = [['j k', U.roadmapKeys.bar], ['h l', U.roadmapKeys.time], ['+ -', U.roadmapKeys.zoom], ['t', U.roadmapKeys.today]] as const;
  const epics = [
    [E[0], 0, 3, 'p'],
    [E[1], 1.5, 4.5, 's'],
    [E[2], 3, 6, 'a'],
  ] as const;
  const W = 6;
</script>

<div class="rm" use:inview={{ threshold: 0.5 }} role="img" aria-label={i18n.m.landing.views.roadmapAlt}>
  <div class="tabs">{#each U.projectTabs as t, i (i)}{#if i === 4}<b><i>{i + 1}</i>{t}</b>{:else}<span><i>{i + 1}</i>{t}</span>{/if}{/each}</div>
  <div class="area">
    {#each cycles as [n, a, b] (n)}
      <div class="band" style:left="{(a / W) * 100}%" style:width="{((b - a) / W) * 100}%"><span>{n}</span></div>
    {/each}
    {#each epics as [n, a, b, c], i (n)}
      <div class="bar" data-c={c} style:--i={i} style:top="{40 + i * 34}px" style:left="{(a / W) * 100}%" style:width="{((b - a) / W) * 100}%"><span>{n}</span></div>
    {/each}
    <div class="ms" style:left="{(5 / W) * 100}%"><i></i><span>v1</span></div>
    <div class="now" style:left="{(1.1 / W) * 100}%"></div>
  </div>
  <div class="foot">{#each keys as [k, what] (k)}<span><b>{k}</b> {what}</span>{/each}</div>
</div>

<style>
  .rm { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); padding: 12px; }
  .tabs { display: flex; gap: 12px; font-size: 12px; color: var(--ink-3); margin-bottom: 10px; overflow: hidden; white-space: nowrap; }
  .tabs b { color: var(--ink-1); font-weight: 600; box-shadow: inset 0 -2px 0 var(--accent); }
  @media (max-width: 480px) { .tabs { gap: 8px; font-size: 11px; } .tabs i { margin-right: 2px; } }
  .area { position: relative; height: 158px; }
  .band { position: absolute; top: 0; bottom: 0; border-left: 1px dashed var(--hairline); }
  .band:nth-child(odd) { background: var(--surface-1); }
  .band span { position: absolute; top: 6px; left: 8px; font-size: 11px; color: var(--ink-3); }
  .bar {
    position: absolute; height: 24px; border-radius: 7px; padding: 0 8px; display: flex; align-items: center;
    font-size: 11.5px; color: var(--ink-1); white-space: nowrap; overflow: hidden;
    background: color-mix(in oklch, var(--c) 22%, var(--color-background)); box-shadow: inset 3px 0 0 var(--c);
    transform-origin: left center; transform: scaleX(0.2); opacity: 0;
    transition: transform var(--spring-gentle-ms) var(--spring-gentle) calc(var(--i) * 70ms), opacity var(--dur-fade) var(--ease) calc(var(--i) * 70ms);
  }
  .bar[data-c='p'] { --c: var(--color-primary); }
  .bar[data-c='s'] { --c: var(--color-secondary); }
  .bar[data-c='a'] { --c: var(--color-accent); }
  .rm:global([data-seen]) .bar { transform: none; opacity: 1; }
  .ms { position: absolute; bottom: 4px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 11px; color: var(--ink-2); }
  .ms i { width: 11px; height: 11px; transform: rotate(45deg); background: var(--color-warning); border-radius: 2px; }
  .now { position: absolute; top: 0; bottom: 0; width: 1.5px; background: var(--accent); }
  .tabs i { font-style: normal; margin-right: 4px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
  .foot { margin-top: 8px; font-size: 11.5px; color: var(--ink-3); display: flex; flex-wrap: wrap; gap: 2px 12px; }
  .foot b { color: var(--ink-2); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) { .bar { transform: none; opacity: 1; } }
</style>
