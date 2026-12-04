<script lang="ts">
  import { LOCALES, LANG_NAME, LANG_SHORT, localePath, storeLocale, type Locale } from '../i18n/locales.ts';
  import { i18n } from '../i18n/i18n.svelte.ts';

  // The same page in another language. Plain links (crawlable; the app's
  // router intercepts them); the choice is remembered for the banner.
  let { rest, variant = 'menu' }: { rest: string; variant?: 'menu' | 'inline' } = $props();
  let open = $state(false);
  let root: HTMLDivElement | undefined = $state();

  function pick(l: Locale) {
    storeLocale(l);
    open = false;
  }
  function onDoc(e: MouseEvent) {
    if (open && root && !root.contains(e.target as Node)) open = false;
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) {
      open = false;
      root?.querySelector<HTMLElement>('.trigger')?.focus();
    }
  }
</script>

<svelte:document onclick={onDoc} onkeydown={onKey} />

{#if variant === 'inline'}
  <nav class="inline" aria-label={i18n.m.common.language}>
    {#each LOCALES as l (l)}
      <a href={localePath(l, rest)} hreflang={l} lang={l} aria-current={l === i18n.locale ? 'true' : undefined} onclick={() => pick(l)}>{LANG_NAME[l]}</a>
    {/each}
  </nav>
{:else}
  <div class="ls" bind:this={root}>
    <button class="trigger" onclick={() => (open = !open)} aria-expanded={open} aria-haspopup="true" aria-label={i18n.m.common.languageOf(LANG_NAME[i18n.locale])}>
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" /><path d="M1.8 8h12.4M8 1.8c1.8 1.8 2.6 4 2.6 6.2S9.8 12.4 8 14.2M8 1.8C6.2 3.6 5.4 5.8 5.4 8s.8 4.4 2.6 6.2" /></svg>
      <span>{LANG_SHORT[i18n.locale]}</span>
    </button>
    {#if open}
      <div class="panel" role="group" aria-label={i18n.m.common.language}>
        {#each LOCALES as l (l)}
          <a href={localePath(l, rest)} hreflang={l} lang={l} aria-current={l === i18n.locale ? 'true' : undefined} onclick={() => pick(l)}>{LANG_NAME[l]}</a>
        {/each}
      </div>
    {/if}
  </div>
{/if}

<style>
  .ls { position: relative; }
  .trigger {
    display: inline-flex; align-items: center; gap: 5px; height: 32px; padding: 0 8px; border-radius: var(--radius);
    font-size: 12.5px; font-weight: 600; color: var(--ink-2); letter-spacing: 0.02em;
    transition: background var(--dur-tap) var(--ease), color var(--dur-fade) var(--ease);
  }
  .trigger:hover, .trigger[aria-expanded='true'] { background: var(--tint-hover); color: var(--ink-1); }
  .trigger svg { fill: none; stroke: currentColor; stroke-width: 1.2; }
  .panel {
    position: absolute; right: 0; top: calc(100% + 6px); z-index: 50; min-width: 150px; padding: 6px; display: grid; gap: 2px;
    border-radius: 12px; background: var(--glass-bg-strong); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--elev-3), var(--edge-light); transform-origin: top right;
    animation: grow var(--spring-snappy-ms) var(--spring-snappy);
  }
  @keyframes grow { from { opacity: 0; transform: scale(0.94); } }
  .panel a { position: relative; padding: 6px 10px; border-radius: 8px; color: var(--ink-2); font-size: 14px; }
  .panel a:hover { background: var(--tint-hover); color: var(--ink-1); text-decoration: none; }
  .panel a[aria-current='true'] { background: var(--accent-wash); color: var(--ink-1); font-weight: 560; }
  .inline { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 13.5px; }
  .inline a { color: var(--ink-2); }
  .inline a[aria-current='true'] { color: var(--ink-1); font-weight: 600; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 4px; }
  @media (prefers-reduced-motion: reduce) { .panel { animation: none; } }
</style>
