<script lang="ts">
  import type { Component } from 'svelte';
  import { groups, pages, findPage, specUrl } from './registry.ts';
  import { i18n, href, loadDocsDiagrams } from '../i18n/i18n.svelte.ts';

  let { slug }: { slug: string } = $props();

  // One chunk per page per language: ./pages/<locale>/<slug>.svelte.
  const loaders = import.meta.glob<{ default: Component }>('./pages/*/*.svelte');
  const d = $derived(i18n.m.docs);
  const meta = (s: string) => d.pages[s as keyof typeof d.pages];
  let Page: Component | null = $state(null);
  let loading = $state(false);

  $effect(() => {
    const s = slug;
    const load = loaders[`./pages/${i18n.locale}/${s}.svelte`];
    if (!load) return;
    loading = true;
    const l = i18n.locale;
    Promise.all([load(), loadDocsDiagrams(l)]).then(([m, dd]) => {
      if (slug === s) {
        i18n.dd = dd;
        Page = m.default;
        loading = false;
      }
    });
  });

  const page = $derived(findPage(slug)!);
  const idx = $derived(pages.findIndex((p) => p.slug === slug));
  const prev = $derived(idx > 0 ? pages[idx - 1] : null);
  const next = $derived(idx < pages.length - 1 ? pages[idx + 1] : null);

  // Search: titles, summaries and keywords of every page (cheap, no index).
  let q = $state('');
  let input: HTMLInputElement | undefined = $state();
  let navOpen = $state(false);
  let active = $state(0);
  const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const results = $derived.by(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return pages
      .map((p) => {
        const pm = meta(p.slug);
        const hay = norm(`${pm.title} ${pm.summary} ${pm.keywords} ${p.slug}`);
        const t = norm(pm.title);
        let score = 0;
        for (const term of terms) {
          if (!hay.includes(term)) return null;
          score += t.includes(term) ? 3 : 1;
        }
        return { p, score };
      })
      .filter((r): r is { p: (typeof pages)[number]; score: number } => !!r)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.p);
  });

  function onWindowKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (e.key === '/' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      navOpen = true;
      input?.focus(); // visible on desktop; on phones the panel opens first
      requestAnimationFrame(() => input?.focus());
    }
  }
  function onSearchKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      q = '';
      input?.blur();
    } else if (e.key === 'ArrowDown' || (e.ctrlKey && e.key === 'n')) {
      active = Math.min(results.length - 1, active + 1);
      e.preventDefault();
    } else if (e.key === 'ArrowUp' || (e.ctrlKey && e.key === 'p')) {
      active = Math.max(0, active - 1);
      e.preventDefault();
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      const to = href(`/docs/${results[active].slug}`);
      q = '';
      navOpen = false;
      document.querySelector<HTMLAnchorElement>(`.sidebar a[href="${to}"]`)?.click();
    }
  }
  $effect(() => {
    q;
    active = 0;
  });
  $effect(() => {
    slug;
    navOpen = false;
  });
</script>

<svelte:window onkeydown={onWindowKey} />

<div class="docs">
  <aside class="sidebar" class:open={navOpen} aria-label={d.nav}>
    <button class="toggle" onclick={() => (navOpen = !navOpen)} aria-expanded={navOpen} aria-controls="docnav">
      <span>{meta(page.slug).title}</span><span class="chev" aria-hidden="true">▾</span>
    </button>
    <div class="navin" id="docnav">
      <div class="search">
        <input bind:this={input} bind:value={q} type="search" placeholder={d.search} aria-label={d.search} onkeydown={onSearchKey} />
        <kbd aria-hidden="true">/</kbd>
      </div>
      {#if q}
        <ul class="results" aria-live="polite">
          {#each results as r, i (r.slug)}
            <li><a href={href(`/docs/${r.slug}`)} class:act={i === active} onclick={() => (q = '')}><b>{meta(r.slug).title}</b><small>{meta(r.slug).summary}</small></a></li>
          {:else}
            <li class="none">{d.none(q)}</li>
          {/each}
        </ul>
      {/if}
      <nav>
        {#each groups as g (g.id)}
          <div class="g">{d.groups[g.id]}</div>
          {#each g.pages as p (p.slug)}
            <a href={href(`/docs/${p.slug}`)} aria-current={p.slug === slug ? 'page' : undefined}>{meta(p.slug).title}</a>
          {/each}
        {/each}
      </nav>
    </div>
  </aside>

  <article class="content">
    <div class="meta">
      <span class="grp">{d.groups[groups.find((g) => g.pages.includes(page))?.id ?? 'start']}</span>
      <span class="specs">{d.summarizes}
        {#each page.specs as s, i (s)}{#if i}, {/if}<a href={specUrl(s)} target="_blank" rel="noopener"><code>{s}</code></a>{/each}
      </span>
    </div>
    <div class="prose" class:loading>
      {#if Page}
        {#key Page}<div class="page-in"><Page /></div>{/key}
      {/if}
    </div>
    <nav class="pn" aria-label={d.prevNext}>
      {#if prev}<a href={href(`/docs/${prev.slug}`)} class="prev"><small>{d.prev}</small>{meta(prev.slug).title}</a>{:else}<span></span>{/if}
      {#if next}<a href={href(`/docs/${next.slug}`)} class="next"><small>{d.next}</small>{meta(next.slug).title}</a>{/if}
    </nav>
  </article>
</div>

<style>
  .docs { max-width: 1180px; margin: 0 auto; padding: 24px 16px 0; display: grid; gap: 32px; }
  @media (min-width: 960px) { .docs { grid-template-columns: 240px minmax(0, 1fr); gap: 48px; padding-top: 40px; } }
  .sidebar { font-size: 14px; }
  @media (min-width: 960px) {
    .sidebar { position: sticky; top: 76px; align-self: start; max-height: calc(100vh - 96px); overflow: auto; padding-right: 4px; }
  }
  .toggle {
    width: 100%; display: flex; justify-content: space-between; align-items: center; height: 42px; padding: 0 14px;
    border-radius: 10px; background: var(--surface-1); border: 1px solid var(--hairline-soft); font-weight: 560; cursor: pointer;
  }
  @media (min-width: 960px) { .toggle { display: none; } }
  .chev { transition: transform var(--spring-snappy-ms) var(--spring-snappy); color: var(--ink-3); }
  .open .chev { transform: rotate(180deg); }
  @media (max-width: 959px) {
    .navin { display: none; margin-top: 8px; padding: 10px; border-radius: 12px; background: var(--surface-1); }
    .open .navin { display: block; animation: drop var(--spring-gentle-ms) var(--spring-gentle); }
  }
  @keyframes drop { from { opacity: 0; transform: translateY(-4px); } }
  .search { position: relative; margin-bottom: 14px; }
  .search input {
    width: 100%; height: 36px; padding: 0 34px 0 12px; border-radius: 9px; border: 1px solid var(--hairline);
    background: var(--surface-sunk); color: var(--ink-1); font-size: 14px; outline: none;
  }
  .search input:focus { border-color: var(--accent-line); box-shadow: 0 0 0 3px var(--accent-wash); }
  .search kbd { position: absolute; right: 8px; top: 8px; }
  .results { margin-bottom: 14px; display: grid; gap: 2px; }
  .results a { display: grid; padding: 6px 10px; border-radius: 8px; color: var(--ink-1); }
  .results a.act, .results a:hover { background: var(--accent-wash); box-shadow: inset 2px 0 0 var(--accent); text-decoration: none; }
  .results small { color: var(--ink-3); font-size: 12px; }
  .none { color: var(--ink-3); padding: 6px 10px; }
  nav .g { font-size: 11px; letter-spacing: var(--tracking-caps); text-transform: uppercase; color: var(--ink-3); font-weight: 600; margin: 16px 0 4px 10px; }
  nav .g:first-child { margin-top: 0; }
  nav a {
    position: relative; display: block; padding: 4px 10px; border-radius: 8px; color: var(--ink-2);
    transition: background var(--dur-tap) var(--ease), color var(--dur-fade) var(--ease);
  }
  nav a:hover { background: var(--tint-hover); color: var(--ink-1); text-decoration: none; }
  nav a[aria-current='page'] { background: var(--accent-wash); color: var(--ink-1); font-weight: 560; }
  nav a[aria-current='page']::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; border-radius: 2px; background: var(--accent); }

  .content { min-width: 0; }
  .meta { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; font-size: 12.5px; color: var(--ink-3); margin-bottom: 14px; }
  .grp { font-weight: 600; letter-spacing: var(--tracking-caps); text-transform: uppercase; font-size: 11px; }
  .specs code { font-size: 11.5px; padding: 1px 5px; border-radius: 4px; background: var(--surface-2); color: var(--ink-2); }
  .prose { min-height: 60vh; }
  .page-in { animation: rise var(--spring-gentle-ms) var(--spring-gentle); }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } }
  .pn { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 56px 0 0; max-width: 72ch; }
  .pn a { display: grid; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--hairline-soft); color: var(--ink-1); font-weight: 560; transition: border-color var(--dur-fade) var(--ease), transform var(--spring-snappy-ms) var(--spring-snappy); }
  .pn a:hover { border-color: var(--accent-line); text-decoration: none; transform: translateY(-1px); }
  .pn small { color: var(--ink-3); font-weight: 400; font-size: 12px; }
  .pn .next { text-align: right; grid-column: 2; }
  @media (prefers-reduced-motion: reduce) { .page-in, .open .navin { animation: none; } }
</style>
