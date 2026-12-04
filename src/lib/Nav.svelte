<script lang="ts">
  import ThemePicker from './ThemePicker.svelte';
  import Wordmark from './Wordmark.svelte';
  import LangSwitch from './LangSwitch.svelte';
  import type { ThemeMode } from './themes.ts';
  import { i18n, href } from '../i18n/i18n.svelte.ts';

  let {
    route,
    rest,
    mode = $bindable(),
    darkName = $bindable(),
    lightName = $bindable(),
  }: { route: 'home' | 'docs'; rest: string; mode: ThemeMode; darkName: string; lightName: string } = $props();
</script>

<header class="nav">
  <div class="in">
    <a href={href('/')} class="brand" aria-label={i18n.m.common.home}><Wordmark /><span>lumi</span></a>
    <nav aria-label={i18n.m.common.navMain}>
      <a href="#recursos" class="wide">{i18n.m.common.features}</a>
      <a href={href('/docs/instalar')} aria-current={route === 'docs' ? 'page' : undefined}>{i18n.m.common.docs}</a>
      <a href="#baixar">{i18n.m.common.download}</a>
      <a href="https://github.com/ViniZap4/lumi" class="wide" target="_blank" rel="noopener">GitHub</a>
    </nav>
    <LangSwitch {rest} />
    <ThemePicker bind:mode bind:darkName bind:lightName />
  </div>
</header>

<style>
  .nav {
    position: sticky; top: 0; z-index: 40;
    background: color-mix(in oklch, var(--color-background) 82%, transparent);
    backdrop-filter: blur(14px) saturate(1.4);
    -webkit-backdrop-filter: blur(14px) saturate(1.4);
    border-bottom: 1px solid var(--hairline-soft);
  }
  .in { max-width: 1180px; margin: 0 auto; height: 56px; padding: 0 16px; display: flex; align-items: center; gap: 8px; }
  .brand { display: inline-flex; align-items: center; gap: 8px; color: var(--ink-1); font-weight: 680; font-size: 17px; letter-spacing: -0.01em; }
  .brand:hover { text-decoration: none; }
  nav { margin-left: auto; display: flex; gap: 2px; }
  nav a {
    padding: 6px 10px; border-radius: var(--radius); color: var(--ink-2); font-size: 14px; font-weight: 500;
    transition: background var(--dur-tap) var(--ease), color var(--dur-fade) var(--ease);
  }
  nav a:hover { background: var(--tint-hover); color: var(--ink-1); text-decoration: none; }
  nav a[aria-current='page'] { color: var(--ink-1); box-shadow: inset 0 -2px 0 var(--accent); border-radius: var(--radius) var(--radius) 0 0; }
  @media (max-width: 640px) {
    .wide { display: none; }
    nav a { padding: 6px 8px; }
  }
</style>
