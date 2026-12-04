<script lang="ts">
  import { localePath, storeLocale, type Locale } from '../i18n/locales.ts';

  // Suggests the visitor's language on their first visit to "/". Never
  // redirects (bad for crawlers, annoying for people). Fixed at the
  // bottom, so showing it moves nothing on the page. Its copy is written
  // in the suggested language and kept here: the visitor's catalog isn't
  // loaded yet, and loading it just for one line would cost a request.
  let { to, ondone }: { to: Locale; ondone: () => void } = $props();

  const copy: Partial<Record<Locale, { text: string; go: string; stay: string }>> = {
    en: { text: 'This site is also in English.', go: 'Read in English', stay: 'Continuar em português' },
    es: { text: 'Este sitio también está en español.', go: 'Leer en español', stay: 'Continuar em português' },
  };
  const c = $derived(copy[to]);
</script>

{#if c}
  <div class="lb" role="region" aria-label={c.text} lang={to}>
    <span>{c.text}</span>
    <a class="btn primary" href={localePath(to, '/')} hreflang={to} onclick={() => (storeLocale(to), ondone())}>{c.go}</a>
    <button class="btn ghost" lang="pt-BR" onclick={() => (storeLocale('pt-BR'), ondone())}>{c.stay}</button>
  </div>
{/if}

<style>
  .lb {
    position: fixed; z-index: 60; left: 50%; bottom: 16px; transform: translateX(-50%);
    width: max-content; max-width: calc(100vw - 32px);
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 12px 10px 16px;
    border-radius: 14px; background: var(--glass-bg-strong); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--elev-3), var(--edge-light); font-size: 14px; color: var(--ink-1);
    animation: up var(--spring-gentle-ms) var(--spring-gentle);
  }
  .btn { height: 32px; font-size: 13px; }
  .ghost { border-color: transparent; color: var(--ink-3); }
  @keyframes up { from { opacity: 0; transform: translate(-50%, 8px); } }
  @media (prefers-reduced-motion: reduce) { .lb { animation: none; } }
</style>
