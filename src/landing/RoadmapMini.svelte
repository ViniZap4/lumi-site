<script lang="ts">
  import { inview } from '../lib/motion.ts';
  // The project sheet's Roadmap tab (SPEC-PROJECTS §4): sprints as bands,
  // epics as bars, milestones as diamonds. Bars grow in once on view.
  const sprints = [['S49', 0, 2], ['S50', 2, 4], ['S51', 4, 6]] as const;
  const epics = [
    ['Editor offline', 0, 3, 'p'],
    ['Docs novas', 1.5, 4.5, 's'],
    ['Publicação', 3, 6, 'a'],
  ] as const;
  const W = 6;
</script>

<div class="rm" use:inview={{ threshold: 0.5 }} role="img" aria-label="Roadmap com três sprints, três épicos e o marco v1 no meio da sprint S51">
  <div class="tabs"><span>Projeto</span><span>Backlog</span><span>Sprint</span><b>Roadmap</b><span>Issues</span><span>Relatórios</span></div>
  <div class="area">
    {#each sprints as [n, a, b] (n)}
      <div class="band" style:left="{(a / W) * 100}%" style:width="{((b - a) / W) * 100}%"><span>{n}</span></div>
    {/each}
    {#each epics as [n, a, b, c], i (n)}
      <div class="bar" data-c={c} style:--i={i} style:top="{40 + i * 34}px" style:left="{(a / W) * 100}%" style:width="{((b - a) / W) * 100}%"><span>{n}</span></div>
    {/each}
    <div class="ms" style:left="{(5 / W) * 100}%"><i></i><span>v1</span></div>
    <div class="now" style:left="{(1.1 / W) * 100}%"></div>
  </div>
  <div class="foot">velocidade média: últimas 3 sprints · saúde: <b>no prazo</b></div>
</div>

<style>
  .rm { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); padding: 12px; }
  .tabs { display: flex; gap: 12px; font-size: 12px; color: var(--ink-3); margin-bottom: 10px; overflow: hidden; white-space: nowrap; }
  .tabs b { color: var(--ink-1); font-weight: 600; box-shadow: inset 0 -2px 0 var(--accent); }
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
  .foot { margin-top: 8px; font-size: 11.5px; color: var(--ink-3); }
  .foot b { color: var(--ok); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) { .bar { transform: none; opacity: 1; } }
</style>
