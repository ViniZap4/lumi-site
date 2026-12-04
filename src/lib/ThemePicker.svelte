<script lang="ts">
  import { i18n } from '../i18n/i18n.svelte.ts';
  import { themes, themeGroups, applyTheme, resolveTheme, saveThemeSettings, type ThemeMode } from './themes.ts';

  let {
    mode = $bindable('auto'),
    darkName = $bindable('tokyo-night'),
    lightName = $bindable('tokyo-day'),
  }: { mode: ThemeMode; darkName: string; lightName: string } = $props();

  let open = $state(false);
  let btn: HTMLButtonElement | undefined = $state();
  let panel: HTMLDivElement | undefined = $state();
  const current = $derived(themes[resolveTheme(mode, darkName, lightName)] ?? themes['tokyo-night']);

  const t9 = $derived(i18n.m.theme);
  const modes = $derived<{ id: ThemeMode; label: string }[]>([
    { id: 'auto', label: t9.auto },
    { id: 'dark', label: t9.dark },
    { id: 'light', label: t9.light },
  ]);

  function persist() {
    applyTheme(resolveTheme(mode, darkName, lightName));
    saveThemeSettings(mode, darkName, lightName);
  }
  function setMode(m: ThemeMode) {
    mode = m;
    persist();
  }
  function pick(name: string) {
    if (themes[name].isDark) {
      darkName = name;
      if (mode === 'light') mode = 'dark';
    } else {
      lightName = name;
      if (mode === 'dark') mode = 'light';
    }
    persist();
  }
  function selected(name: string) {
    return themes[name].isDark ? name === darkName : name === lightName;
  }
  function toggle() {
    open = !open;
    if (open) requestAnimationFrame(() => panel?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
  }
  function onKey(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === 'Escape') {
      open = false;
      btn?.focus();
      return;
    }
    // j/k and arrows walk the options, like every list in lumi.
    const dir = e.key === 'ArrowDown' || e.key === 'j' ? 1 : e.key === 'ArrowUp' || e.key === 'k' ? -1 : 0;
    if (!dir || !panel) return;
    const items = [...panel.querySelectorAll<HTMLElement>('button')];
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + dir + items.length) % items.length]?.focus();
    e.preventDefault();
  }
  function onDocClick(e: MouseEvent) {
    if (open && !(e.target as Element).closest('.tp')) open = false;
  }
</script>

<svelte:window onkeydown={onKey} onclick={onDocClick} />

<div class="tp">
  <button bind:this={btn} class="trigger" onclick={toggle} aria-expanded={open} aria-haspopup="true" aria-label={t9.current(current.name)}>
    <span class="sw" style:background={current.primary}></span>
    <span class="nm">{current.name}</span>
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
  </button>
  {#if open}
    <div class="panel" bind:this={panel} role="group" aria-label={t9.label}>
      <div class="modes" role="radiogroup" aria-label={t9.mode}>
        {#each modes as m (m.id)}
          <button role="radio" aria-checked={mode === m.id} onclick={() => setMode(m.id)}>{m.label}</button>
        {/each}
      </div>
      {#each themeGroups as g (g.id)}
        <div class="glabel">{t9[g.id]}</div>
        <div role="radiogroup" aria-label={t9[g.id]}>
          {#each g.names as name (name)}
            {@const t = themes[name]}
            <button class="row" role="radio" aria-checked={selected(name)} onclick={() => pick(name)}>
              <span class="chips">
                <span style:background={t.background} style:border-color={t.border}></span>
                <span style:background={t.primary}></span>
                <span style:background={t.secondary}></span>
              </span>
              <span>{t.name}</span>
              <span class="kind">{(t.isDark ? t9.dark : t9.light).toLowerCase()}</span>
            </button>
          {/each}
        </div>
      {/each}
      <p class="note">O mesmo catálogo dos apps. Fica salvo só neste navegador.</p>
    </div>
  {/if}
</div>

<style>
  .tp { position: relative; }
  .trigger {
    display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 10px;
    border-radius: var(--radius); border: 1px solid var(--hairline); color: var(--ink-2); font-size: 13px;
    background: var(--surface-1); cursor: pointer;
    transition: transform var(--spring-snappy-ms) var(--spring-snappy), background var(--dur-tap) var(--ease);
  }
  .trigger:active { transform: scale(0.96); }
  .sw { width: 10px; height: 10px; border-radius: 99px; box-shadow: 0 0 0 3px var(--accent-wash); }
  .panel {
    position: absolute; right: 0; top: calc(100% + 8px); width: 260px; max-height: min(70vh, 560px); overflow: auto;
    padding: 6px; border-radius: 14px; background: var(--glass-bg-strong);
    backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--elev-3), var(--edge-light);
    transform-origin: top right;
    animation: pop var(--spring-bouncy-ms) var(--spring-bouncy);
  }
  @keyframes pop { from { opacity: 0; transform: scale(0.94) translateY(-6px); } }
  .modes { display: flex; gap: 2px; padding: 2px; margin-bottom: 4px; border-radius: var(--radius); background: var(--surface-sunk); }
  .modes button { flex: 1; height: 28px; border-radius: 6px; font-size: 12.5px; color: var(--ink-3); cursor: pointer; }
  .modes button[aria-checked='true'] { background: var(--surface-2); color: var(--ink-1); box-shadow: var(--elev-1); }
  .glabel { padding: 10px 8px 4px; font-size: 11px; letter-spacing: var(--tracking-caps); text-transform: uppercase; color: var(--ink-3); font-weight: 600; }
  .row {
    position: relative; width: 100%; display: flex; align-items: center; gap: 10px; height: 32px; padding: 0 8px;
    border-radius: var(--radius); font-size: 13px; color: var(--ink-2); cursor: pointer; text-align: left;
  }
  .row:hover, .row:focus-visible { background: var(--tint-hover); color: var(--ink-1); }
  .row[aria-checked='true'] { background: var(--accent-wash); color: var(--ink-1); }
  .row[aria-checked='true']::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; border-radius: 2px; background: var(--accent); }
  .chips { display: inline-flex; }
  .chips span { width: 12px; height: 12px; border-radius: 99px; margin-right: -3px; border: 1px solid var(--color-background); }
  .kind { margin-left: auto; font-size: 11px; color: var(--ink-3); }
  .note { padding: 8px; font-size: 11.5px; color: var(--ink-3); line-height: 1.4; }
  @media (max-width: 640px) { .nm { display: none; } }
  @media (prefers-reduced-motion: reduce) { .panel { animation: none; } }
</style>
