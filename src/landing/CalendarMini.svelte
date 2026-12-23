<script lang="ts">
  // December 2026 (starts on a Tuesday). Items come from date tokens in
  // notes, cards and canvases (SPEC-DATES); this is a static picture.
  // Month and weekday names come from Intl in the apps' UI language;
  // the items are note content, in the site's language.
  import { i18n } from '../i18n/i18n.svelte.ts';
  const C = i18n.m.demo.cal; // the page re-mounts on a language change
  const U = i18n.m.ui;
  const items: Record<number, { t: string; k?: 'over' | 'rem' | 'rep' }[]> = {
    1: [{ t: C.retro, k: 'rep' }],
    3: [{ t: C.reviewDocs, k: 'over' }],
    8: [{ t: `${i18n.m.demo.cycle} 50` }],
    10: [{ t: C.announce }, { t: C.remind, k: 'rem' }],
    12: [{ t: C.video }],
    15: [{ t: C.retro, k: 'rep' }],
    18: [{ t: C.release }],
    29: [{ t: C.retro, k: 'rep' }],
  };
  const today = 4;
  const cells = [null, ...Array.from({ length: 31 }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  // 2026-11-30 is a Monday: seven days from there name the columns.
  const wd = new Intl.DateTimeFormat(U.calLocale, { weekday: 'short', timeZone: 'UTC' });
  const dow = Array.from({ length: 7 }, (_, i) => wd.format(new Date(Date.UTC(2026, 10, 30 + i))).replace(/\.$/, '').toLowerCase());
  const month = new Intl.DateTimeFormat(U.calLocale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 11, 4)));
</script>

<div class="cal" role="img" aria-label={i18n.m.landing.views.calendarAlt}>
  <div class="hd"><b>{month}</b><span><kbd>m</kbd> {U.calKeys.month} · <kbd>w</kbd> {U.calKeys.week} · <kbd>t</kbd> {U.calKeys.today}</span></div>
  <div class="grid">
    {#each dow as d (d)}<div class="dow">{d}</div>{/each}
    {#each cells as c, i (i)}
      <div class="cell" class:empty={!c} class:today={c === today}>
        {#if c}<span class="d">{c}</span>{/if}
        {#each (c && items[c]) || [] as it (it.t)}
          <span class="chip" data-k={it.k}>{it.k === 'rep' ? '↻ ' : it.k === 'rem' ? '◔ ' : ''}{it.t}</span>
        {/each}
      </div>
    {/each}
  </div>
</div>

<style>
  .cal { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); padding: 12px; }
  .hd { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; margin-bottom: 8px; flex-wrap: wrap; }
  .hd span { font-size: 11.5px; color: var(--ink-3); display: inline-flex; gap: 4px; align-items: center; }
  .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 3px; }
  .dow { font-size: 10.5px; color: var(--ink-3); text-align: center; padding-bottom: 2px; }
  .cell { min-height: 54px; border-radius: 7px; background: var(--surface-1); padding: 3px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .cell.empty { background: transparent; }
  .cell.today { box-shadow: inset 0 0 0 1.5px var(--accent); }
  .d { font-size: 10.5px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
  .today .d { color: var(--accent-ink); font-weight: 700; }
  .chip { font-size: 10px; line-height: 1.3; padding: 1px 4px; border-radius: 4px; background: var(--accent-wash); color: var(--ink-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chip[data-k='over'] { background: color-mix(in oklch, var(--color-error) 14%, transparent); }
  .chip[data-k='rem'] { background: color-mix(in oklch, var(--color-warning) 16%, transparent); }
  .chip[data-k='rep'] { background: var(--surface-3); }
  @media (max-width: 520px) { .cell { min-height: 44px; } .chip { font-size: 9px; padding: 0 2px; } }
</style>
