<script lang="ts">
  import EditorMock from './EditorMock.svelte';
  import ExplorerDemo from './ExplorerDemo.svelte';
  import KanbanDemo from './KanbanDemo.svelte';
  import CanvasDemo from './CanvasDemo.svelte';
  import CalendarMini from './CalendarMini.svelte';
  import RoadmapMini from './RoadmapMini.svelte';
  import OfflineDemo from './OfflineDemo.svelte';
  import AiConfirmDemo from './AiConfirmDemo.svelte';
  import ClientsShowcase from './ClientsShowcase.svelte';
  import Figure from '../diagrams/Figure.svelte';
  import SyncFlow from '../diagrams/SyncFlow.svelte';
  import Architecture from '../diagrams/Architecture.svelte';
  import { release, releaseDate, assetWhat } from '../lib/release.ts';
  import { i18n, href, rich } from '../i18n/i18n.svelte.ts';

  const L = $derived(i18n.m.landing);
  const D = $derived(i18n.m.demo);
  let disk: 'ler' | 'fonte' = $state('ler');
  type View = 'kanban' | 'canvas' | 'projetos' | 'calendario';
  let view: View = $state('kanban');
  const views: { id: View; key: string }[] = [
    { id: 'kanban', key: 'Space n k' },
    { id: 'canvas', key: 'Space n c' },
    { id: 'projetos', key: 'Space P r' },
    { id: 'calendario', key: 'Space d c' },
  ];
</script>

<main>
  <!-- Hero -->
  <section class="hero">
    <div class="glow" aria-hidden="true"></div>
    <div class="wrap hero-in">
      <div class="copy">
        <p class="badge"><span class="dot"></span> {L.badge(release.version)}</p>
        <h1>{@html L.h1}</h1>
        <p class="sub">{@html L.sub}</p>
        <div class="cta">
          <a class="btn primary" href="#baixar">{L.ctaDownload}</a>
          <a class="btn" href={href('/docs/instalar')}>{L.ctaDocs}</a>
        </div>
        <p class="note">{@html L.license} {L.noCloud}</p>
        {#if L.appsLangNote}<p class="note">{L.appsLangNote}</p>{/if}
      </div>
      <div class="demo"><EditorMock /></div>
    </div>
  </section>

  <!-- Pillar: local-first -->
  <section id="recursos" class="sec">
    <div class="wrap two">
      <div>
        <p class="eyebrow">{L.local.eyebrow}</p>
        <h2>{L.local.h2}</h2>
        <p class="lede">{L.local.lede}</p>
        <ul class="ticks">
          {#each L.local.ticks as t, i (i)}<li>{@html rich(t)}</li>{/each}
        </ul>
      </div>
      <div class="disk">
        <div class="seg" role="radiogroup" aria-label={L.local.viewAs}>
          <button role="radio" aria-checked={disk === 'ler'} onclick={() => (disk = 'ler')}>{L.local.read}</button>
          <button role="radio" aria-checked={disk === 'fonte'} onclick={() => (disk = 'fonte')}>{L.local.source}</button>
        </div>
        {#key disk}
          <div class="file">
            <div class="fname">{D.noteFile}</div>
            {#if disk === 'ler'}
              <div class="read">
                <h3>{D.noteTitle}</h3>
                <div class="tags"><span>#{D.tags[0]}</span><span>#{D.tags[1]}</span></div>
                <div class="co"><b>{D.decision}</b> {D.decisionText}</div>
                <ul>
                  <li><span class="cb done"></span><s>{D.taskDone}</s></li>
                  <li><span class="cb"></span>{D.taskOpen} <span class="due">{D.due}</span></li>
                  <li>{D.see} <a href={href('/docs/markdown')} tabindex="-1">{D.linkTarget}</a></li>
                </ul>
              </div>
            {:else}
              <pre class="src"><span class="fm">---
id: {D.noteSlug}
title: {D.noteTitle}
tags:
  - {D.tags[0]}
  - {D.tags[1]}
---</span>
<span class="h">#</span> {D.noteTitle}

<span class="k">&gt; [!tip]</span> {D.decision}
<span class="k">&gt;</span> {D.decisionText}

<span class="k">- [x]</span> {D.taskDone}
<span class="k">- [ ]</span> {D.taskOpen} <span class="k">📅 2026-12-10</span>
- {D.see} <span class="k">[{D.linkTarget}](&lt;{D.linkTarget}.md&gt;)</span></pre>
            {/if}
          </div>
        {/key}
      </div>
    </div>
  </section>

  <!-- Three clients -->
  <section class="sec alt">
    <div class="wrap">
      <p class="eyebrow">{L.clients.eyebrow}</p>
      <h2>{L.clients.h2}</h2>
      <p class="lede narrow">{L.clients.lede}</p>
      <ClientsShowcase />
    </div>
  </section>

  <!-- Collaboration -->
  <section class="sec">
    <div class="wrap two">
      <div>
        <p class="eyebrow">{L.collab.eyebrow}</p>
        <h2>{L.collab.h2}</h2>
        <p class="lede">{L.collab.lede}</p>
        <OfflineDemo />
      </div>
      <Figure caption={L.collab.caption} play max={480}>
        <SyncFlow />
      </Figure>
    </div>
  </section>

  <!-- Keyboard -->
  <section class="sec alt">
    <div class="wrap two rev">
      <ExplorerDemo />
      <div>
        <p class="eyebrow">{L.keyboard.eyebrow}</p>
        <h2>{L.keyboard.h2}</h2>
        <p class="lede">{@html L.keyboard.lede}</p>
        <dl class="keys">
          <div><dt><kbd>Space</kbd> <kbd>Space</kbd></dt><dd>{L.keyboard.keys.palette}</dd></div>
          <div><dt><kbd>Space</kbd></dt><dd>{L.keyboard.keys.leader}</dd></div>
          <div><dt><kbd>f</kbd></dt><dd>{L.keyboard.keys.hints}</dd></div>
          <div><dt><kbd>Ctrl-w</kbd> <kbd>v</kbd></dt><dd>{@html L.keyboard.keys.split}</dd></div>
          <div><dt><kbd>g</kbd> <kbd>b</kbd></dt><dd>{L.keyboard.keys.books}</dd></div>
        </dl>
        <a href={href('/docs/teclado')} class="more">{L.keyboard.more}</a>
      </div>
    </div>
  </section>

  <!-- Views -->
  <section class="sec">
    <div class="wrap">
      <p class="eyebrow">{L.views.eyebrow}</p>
      <h2>{L.views.h2}</h2>
      <p class="lede narrow">{@html L.views.lede}</p>
      <div class="seg views" role="tablist" aria-label={L.views.tabsLabel}>
        {#each views as v (v.id)}
          <button role="tab" aria-selected={view === v.id} aria-controls="panel-views" id="vt-{v.id}" onclick={() => (view = v.id)}>{L.views.tabs[v.id]}</button>
        {/each}
      </div>
      <div class="viewpanel" id="panel-views" role="tabpanel" aria-labelledby="vt-{view}">
        {#key view}
          <div class="arrive">
            {#if view === 'kanban'}
              <KanbanDemo />
            {:else if view === 'canvas'}
              <CanvasDemo />
            {:else if view === 'projetos'}
              <RoadmapMini />
              <p class="hint">{L.views.projectsHint}</p>
            {:else}
              <CalendarMini />
              <p class="hint">{@html L.views.calendarHint}</p>
            {/if}
            <p class="kbd-hint">{L.views.shortcut} <kbd>{views.find((v) => v.id === view)?.key}</kbd></p>
          </div>
        {/key}
      </div>
    </div>
  </section>

  <!-- AI -->
  <section class="sec alt">
    <div class="wrap two">
      <div>
        <p class="eyebrow">{L.ai.eyebrow}</p>
        <h2>{L.ai.h2}</h2>
        <p class="lede">{@html L.ai.lede}</p>
        <ul class="ticks">
          {#each L.ai.ticks as t, i (i)}<li>{@html rich(t)}</li>{/each}
        </ul>
        <a href={href('/docs/ia')} class="more">{L.ai.more}</a>
      </div>
      <AiConfirmDemo />
    </div>
  </section>

  <!-- Self-hosting + privacy -->
  <section class="sec">
    <div class="wrap two">
      <Figure caption={L.host.caption} play max={480}>
        <Architecture />
      </Figure>
      <div>
        <p class="eyebrow">{L.host.eyebrow}</p>
        <h2>{L.host.h2}</h2>
        <p class="lede">{@html L.host.lede}</p>
        <ul class="ticks">
          {#each L.host.ticks as t, i (i)}<li>{@html rich(t)}</li>{/each}
        </ul>
        <a href={href('/docs/servidor')} class="more">{L.host.more}</a>
      </div>
    </div>
  </section>

  <!-- Download -->
  <section id="baixar" class="sec alt">
    <div class="wrap">
      <p class="eyebrow">{L.dl.eyebrow}</p>
      <h2>lumi {release.tag}</h2>
      {#if release.prerelease}
        <p class="ver"><span class="pill soon">{L.dl.test}</span> <a href={release.stable.page} rel="noopener">{@html L.dl.stable(release.stable.tag)}</a></p>
      {/if}
      <p class="lede narrow">{@html L.dl.lede(releaseDate(i18n.locale), release.url(release.sums))} {@html L.dl.appsLang}</p>
      <div class="dl">
        {#each release.assets as a (a.file)}
          <a class="asset" href={release.url(a.file)} rel="noopener">
            <span class="os">{a.os}</span>
            <span class="what">{assetWhat(a, i18n.locale)}</span>
            <span class="fn">{a.file}</span>
          </a>
        {/each}
      </div>
      <div class="callout warning">
        <span class="t">{L.dl.macWarnTitle}</span>
        {L.dl.macWarn} <code>xattr -dr com.apple.quarantine /Applications/Lumi.app</code>.
      </div>
      <p class="note wide">{L.dl.desktop}</p>
      <p class="rel"><a href={release.page}>{L.dl.notes}</a> · <a href="https://github.com/ViniZap4/lumi/releases">{L.dl.all}</a> · <a href={href('/docs/instalar')}>{L.dl.guide}</a></p>
    </div>
  </section>

  <!-- CTA -->
  <section class="sec end">
    <div class="wrap center">
      <h2>{L.end.h2}</h2>
      <p class="lede narrow">{L.end.lede}</p>
      <div class="cta">
        <a class="btn primary" href={href('/docs/instalar')}>{L.end.start}</a>
        <a class="btn" href="https://github.com/ViniZap4/lumi" target="_blank" rel="noopener">{L.end.github}</a>
      </div>
    </div>
  </section>
</main>

<style>
  .wrap { max-width: 1180px; margin: 0 auto; padding: 0 16px; }
  .sec { padding: 88px 0; }
  .sec.alt { background: var(--surface-sunk); }
  h2 { font-size: clamp(26px, 4vw, 36px); line-height: 1.15; font-weight: 680; letter-spacing: var(--tracking-tight); margin: 8px 0 14px; text-wrap: balance; max-width: 22ch; }
  .lede { color: var(--ink-2); font-size: 16.5px; line-height: 1.6; margin-bottom: 20px; }
  .narrow { max-width: 62ch; }
  .two { display: grid; gap: 40px; align-items: center; }
  .two > * { min-width: 0; }
  @media (min-width: 960px) { .two { grid-template-columns: 1fr 1fr; gap: 56px; } }
  main :global(code) { font-size: 0.86em; padding: 0.08em 0.34em; border-radius: 5px; background: var(--surface-2); }
  .more { display: inline-block; margin-top: 14px; font-weight: 560; }
  .ticks { display: grid; gap: 10px; margin: 4px 0 0; color: var(--ink-2); font-size: 15px; }
  .ticks li { position: relative; padding-left: 20px; }
  .ticks li::before { content: ''; position: absolute; left: 2px; top: 0.62em; width: 6px; height: 6px; border-radius: 99px; background: var(--accent); }
  .ticks :global(b) { color: var(--ink-1); font-weight: 620; }

  /* hero */
  .hero { position: relative; padding: 56px 0 80px; overflow: hidden; }
  .glow {
    /* The one ambient element (§6.4): a bloom that breathes at 0.6 Hz for
       30 s after arrival, then stays still. */
    position: absolute; left: 50%; top: -10%; width: 900px; height: 700px; margin-left: -450px; pointer-events: none;
    background: radial-gradient(closest-side, var(--accent-wash), transparent 70%);
    animation: bloom 1667ms var(--ease-breath) 18 alternate;
  }
  @keyframes bloom { to { transform: scale(1.06); opacity: 0.75; } }
  :global(:root[data-hidden='1']) .glow { animation-play-state: paused; }
  .hero-in { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
  @media (min-width: 960px) { .hero-in { grid-template-columns: 1fr 1.05fr; gap: 48px; } .hero { padding: 88px 0 104px; } }
  .badge { display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 10px; border-radius: 99px; border: 1px solid var(--hairline); font-size: 12.5px; color: var(--ink-2); }
  .badge .dot { width: 6px; height: 6px; border-radius: 99px; background: var(--ok); }
  h1 { font-size: clamp(34px, 6.2vw, 58px); line-height: 1.05; font-weight: 720; letter-spacing: -0.035em; margin: 18px 0 18px; }
  h1 :global(.lit) { color: var(--accent-ink); }
  .sub { font-size: clamp(16px, 2vw, 18.5px); color: var(--ink-2); line-height: 1.6; max-width: 40ch; }
  .sub :global(em) { font-style: normal; color: var(--ink-1); font-weight: 560; }
  .cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px; }
  .note { margin-top: 14px; font-size: 13px; color: var(--ink-3); max-width: 52ch; }
  .note :global(a) { color: var(--ink-2); }
  .note.wide { max-width: 72ch; }
  .ver { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; margin-bottom: 14px; font-size: 14.5px; }

  /* disk */
  .seg { display: inline-flex; gap: 2px; padding: 3px; border-radius: 10px; background: var(--surface-sunk); margin-bottom: 12px; }
  .seg button { height: 30px; padding: 0 14px; border-radius: 8px; font-size: 13.5px; color: var(--ink-3); cursor: pointer; }
  .seg button[aria-checked='true'], .seg button[aria-selected='true'] { background: var(--surface-2); color: var(--ink-1); box-shadow: var(--elev-1); }
  .file { border-radius: 14px; background: var(--color-background); box-shadow: var(--elev-2); overflow: hidden; animation: arrive var(--spring-gentle-ms) var(--spring-gentle); min-height: 330px; }
  @keyframes arrive { from { opacity: 0; transform: translateY(4px); } }
  .fname { font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-3); padding: 9px 14px; border-bottom: 1px solid var(--hairline-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .read { padding: 18px 22px; font-size: 15px; }
  .read h3 { font-size: 1.5em; font-weight: 680; letter-spacing: -0.02em; padding-bottom: 6px; border-bottom: 1px solid var(--hairline-soft); }
  .tags { display: flex; gap: 6px; margin: 10px 0; }
  .tags span { font-size: 12px; padding: 1px 8px; border-radius: 99px; border: 1px solid color-mix(in oklch, var(--color-secondary) 55%, transparent); color: var(--ink-2); }
  .tags span + span { border-color: color-mix(in oklch, var(--color-accent) 55%, transparent); }
  .co { padding: 8px 12px; border-radius: 8px; border-left: 3px solid var(--ok); background: color-mix(in oklch, var(--ok) 6%, transparent); margin: 10px 0; }
  .co b { color: color-mix(in oklch, var(--ok) 70%, var(--ink-1)); margin-right: 6px; }
  .read ul { display: grid; gap: 6px; }
  .read li { display: flex; align-items: center; gap: 8px; }
  .read s { color: var(--ink-3); text-decoration-color: var(--ink-4); }
  .cb { width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid var(--ink-3); flex: none; }
  .cb.done { background: var(--accent); border-color: var(--accent); }
  .due { font-size: 12px; color: var(--ink-3); }
  .read a { text-decoration: underline dotted; text-underline-offset: 3px; }
  .src { margin: 0; padding: 16px 18px; font-size: 12.8px; line-height: 1.65; color: var(--ink-1); white-space: pre-wrap; }
  .src .fm { color: var(--ink-3); }
  .src .h, .src .k { color: var(--accent-ink); }

  /* keys */
  .keys { display: grid; gap: 10px; margin-top: 6px; }
  .keys div { display: grid; grid-template-columns: 128px 1fr; gap: 12px; align-items: center; font-size: 14.5px; }
  .keys dt { display: flex; gap: 4px; }
  .keys dd { color: var(--ink-2); }
  .rev > :first-child { order: 2; }
  @media (min-width: 960px) { .rev > :first-child { order: 0; } }

  /* views */
  .views { margin: 8px 0 18px; }
  .viewpanel { max-width: 860px; }
  .arrive { animation: arrive var(--spring-gentle-ms) var(--spring-gentle); }
  .hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }
  .hint :global(code) { font-size: 11.5px; }
  .kbd-hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); display: flex; gap: 6px; align-items: center; }

  /* download */
  .dl { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); margin-bottom: 18px; }
  .asset {
    display: grid; gap: 2px; padding: 14px 16px; border-radius: 12px; background: var(--color-background); box-shadow: var(--elev-1); color: var(--ink-1);
    transition: transform var(--spring-snappy-ms) var(--spring-snappy), box-shadow var(--dur-fade) var(--ease);
  }
  .asset:hover { text-decoration: none; transform: translateY(-2px); box-shadow: var(--elev-2); }
  .asset:active { transform: scale(0.985); }
  .os { font-weight: 650; }
  .what { font-size: 13px; color: var(--ink-2); }
  .asset .fn { font-family: var(--font-mono); font-size: 11.5px; color: var(--ink-3); overflow-wrap: anywhere; margin-top: 4px; }
  .rel { margin-top: 16px; font-size: 14px; color: var(--ink-3); }

  .end { padding: 96px 0 40px; }
  .center { text-align: center; }
  .center h2, .center .lede { margin-left: auto; margin-right: auto; }
  .center .cta { justify-content: center; }

  @media (max-width: 520px) {
    .sec { padding: 64px 0; }
    .keys div { grid-template-columns: 1fr; gap: 4px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow, .file, .arrive { animation: none; }
  }
</style>
