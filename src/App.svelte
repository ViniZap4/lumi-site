<script lang="ts">
  import { onMount } from 'svelte';
  import Nav from './lib/Nav.svelte';
  import Footer from './lib/Footer.svelte';
  import LangBanner from './lib/LangBanner.svelte';
  import Landing from './landing/Landing.svelte';
  import DocsView from './docs/DocsView.svelte';
  import { findPage, legacy } from './docs/registry.ts';
  import { applyTheme, resolveTheme, loadThemeSettings, watchSystemTheme, type ThemeMode } from './lib/themes.ts';
  import { i18n, loadCatalog, setLocale } from './i18n/i18n.svelte.ts';
  import { splitPath, localePath, preferredLocale, storedLocale, type Locale } from './i18n/locales.ts';
  import { headFor } from './i18n/seo.ts';

  let mode: ThemeMode = $state('auto');
  let darkName = $state('tokyo-night');
  let lightName = $state('tokyo-day');
  let route: 'home' | 'docs' = $state('home');
  let slug = $state('instalar');
  /** The current page without the language prefix: "/" or "/docs/<slug>". */
  let rest = $state('/');
  let suggest: Locale | null = $state(null);

  function setMeta(sel: string, value: string) {
    document.querySelector(sel)?.setAttribute('content', value);
  }

  function updateHead() {
    const h = headFor(i18n.locale, rest, i18n.m);
    const root = document.documentElement;
    root.lang = h.lang;
    document.title = h.title;
    setMeta('meta[name="description"]', h.desc);
    setMeta('meta[property="og:title"]', h.title);
    setMeta('meta[property="og:description"]', h.ogDesc);
    setMeta('meta[property="og:url"]', h.url);
    setMeta('meta[property="og:locale"]', h.ogLocale);
    document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((el, i) => el.setAttribute('content', h.ogLocaleAlt[i] ?? ''));
    setMeta('meta[property="og:image:alt"]', h.imageAlt);
    setMeta('meta[name="twitter:title"]', h.title);
    setMeta('meta[name="twitter:description"]', h.ogDesc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', h.url);
    for (const [lang, url] of h.alternates) document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`)?.setAttribute('href', url);
    const ld = document.getElementById('ld');
    if (ld) {
      try {
        const data = JSON.parse(ld.textContent || '{}');
        data.inLanguage = h.lang;
        data.description = h.jsonLdDesc;
        ld.textContent = JSON.stringify(data, null, 2);
      } catch {
        /* leave the static JSON-LD alone */
      }
    }
  }

  let seq = 0;
  async function readRoute() {
    const n = ++seq;
    const { locale, rest: r } = splitPath(window.location.pathname.replace(/\/+$/, '') || '/');
    let next = r;
    let nextRoute: 'home' | 'docs' = 'home';
    let nextSlug = slug;
    if (r.startsWith('/docs')) {
      let s = r.slice(5).replace(/^\//, '') || 'instalar';
      if (legacy[s]) s = legacy[s];
      if (!findPage(s)) s = 'instalar';
      next = `/docs/${s}`;
      if (next !== r) history.replaceState({}, '', localePath(locale, next) + location.hash);
      nextRoute = 'docs';
      nextSlug = s;
    } else {
      next = '/';
    }
    if (locale !== i18n.locale) {
      const m = await loadCatalog(locale);
      if (n !== seq) return; // a newer navigation won
      setLocale(locale, m);
    }
    route = nextRoute;
    slug = nextSlug;
    rest = next;
    updateHead();
  }

  async function navigate(href: string) {
    const [path, hash] = href.split('#');
    history.pushState({}, '', href);
    await readRoute();
    requestAnimationFrame(() => {
      if (hash) document.getElementById(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
      // Move focus to the new content for keyboard and screen readers.
      if (!hash && splitPath(path).rest.startsWith('/docs')) document.getElementById('doc-title')?.focus({ preventScroll: true });
    });
  }

  function onClick(e: MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest('a');
    if (!a || a.target === '_blank' || a.origin !== location.origin || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') ?? '';
    if (href.startsWith('#')) {
      if (route === 'home' || document.getElementById(href.slice(1))) return; // native in-page scroll
      e.preventDefault();
      navigate(localePath(i18n.locale, '/' + href));
      return;
    }
    if (href.startsWith('/')) {
      e.preventDefault();
      if (href !== location.pathname + location.hash) navigate(href);
    }
  }

  onMount(() => {
    const s = loadThemeSettings();
    mode = s.mode;
    darkName = s.darkName;
    lightName = s.lightName;
    applyTheme(resolveTheme(mode, darkName, lightName));
    readRoute();
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    // First visit to "/": offer the visitor's language, never redirect.
    if (location.pathname === '/') {
      const stored = storedLocale();
      const want = stored ?? preferredLocale(navigator.languages ?? [navigator.language]);
      if (want && want !== 'pt-BR') suggest = want;
    }
    window.addEventListener('popstate', readRoute);
    document.addEventListener('click', onClick);
    const stop = watchSystemTheme(() => {
      if (mode === 'auto') applyTheme(resolveTheme(mode, darkName, lightName));
    });
    // Pause every CSS animation while the tab is hidden (DESIGN-LANGUAGE §7.6).
    const vis = () => (document.documentElement.dataset.hidden = document.hidden ? '1' : '');
    document.addEventListener('visibilitychange', vis);
    return () => {
      window.removeEventListener('popstate', readRoute);
      document.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', vis);
      stop();
    };
  });
</script>

<a class="skip" href="#conteudo">{i18n.m.common.skip}</a>
<Nav {route} {rest} bind:mode bind:darkName bind:lightName />
<div id="conteudo">
  {#key i18n.locale}
    {#if route === 'docs'}
      <DocsView {slug} />
    {:else}
      <Landing />
    {/if}
  {/key}
</div>
<Footer {rest} />
{#if suggest && i18n.locale === 'pt-BR' && rest === '/'}
  <LangBanner to={suggest} ondone={() => (suggest = null)} />
{/if}
