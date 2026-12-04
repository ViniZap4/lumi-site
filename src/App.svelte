<script lang="ts">
  import { onMount } from 'svelte';
  import Nav from './lib/Nav.svelte';
  import Footer from './lib/Footer.svelte';
  import Landing from './landing/Landing.svelte';
  import DocsView from './docs/DocsView.svelte';
  import { findPage, legacy } from './docs/registry.ts';
  import { applyTheme, resolveTheme, loadThemeSettings, watchSystemTheme, type ThemeMode } from './lib/themes.ts';

  const BASE = 'https://lumi-note.vercel.app';
  const HOME_TITLE = 'lumi — notas em markdown, no seu disco, ao vivo';
  const HOME_DESC =
    'lumi é um sistema de notas local-first em markdown. Livros portáteis, colaboração ao vivo por CRDT num servidor seu, apps para web, Mac e terminal com o mesmo teclado vim.';

  let mode: ThemeMode = $state('auto');
  let darkName = $state('tokyo-night');
  let lightName = $state('tokyo-day');
  let route: 'home' | 'docs' = $state('home');
  let slug = $state('instalar');

  function setMeta(sel: string, value: string) {
    document.querySelector(sel)?.setAttribute('content', value);
  }

  function updateMeta() {
    const page = route === 'docs' ? findPage(slug) : undefined;
    const title = page ? `${page.title} — docs do lumi` : HOME_TITLE;
    const desc = page ? page.summary : HOME_DESC;
    const url = `${BASE}${page ? `/docs/${page.slug}` : '/'}`;
    document.title = title;
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }

  function readRoute() {
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path.startsWith('/docs')) {
      let s = path.slice(5).replace(/^\//, '') || 'instalar';
      if (legacy[s]) {
        s = legacy[s];
        history.replaceState({}, '', `/docs/${s}`);
      }
      if (!findPage(s)) {
        s = 'instalar';
        history.replaceState({}, '', '/docs/instalar');
      }
      route = 'docs';
      slug = s;
    } else {
      route = 'home';
    }
    updateMeta();
  }

  function navigate(href: string) {
    const [path, hash] = href.split('#');
    history.pushState({}, '', href);
    readRoute();
    requestAnimationFrame(() => {
      if (hash) document.getElementById(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
      // Move focus to the new content for keyboard and screen readers.
      if (!hash && path.startsWith('/docs')) document.getElementById('doc-title')?.focus({ preventScroll: true });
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
      navigate('/' + href);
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

<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<Nav {route} bind:mode bind:darkName bind:lightName />
<div id="conteudo">
  {#if route === 'docs'}
    <DocsView {slug} />
  {:else}
    <Landing />
  {/if}
</div>
<Footer />
