<script lang="ts">
  import Wordmark from './Wordmark.svelte';
  import LangSwitch from './LangSwitch.svelte';
  import { i18n, href } from '../i18n/i18n.svelte.ts';
  let { rest }: { rest: string } = $props();
  const f = $derived(i18n.m.footer);
  const repos = $derived([
    ['lumi', f.repoDesc.monorepo],
    ['lumi-server', f.repoDesc.server],
    ['lumi-web', f.repoDesc.web],
    ['lumi-apple', f.repoDesc.mac],
    ['lumi-tui', f.repoDesc.terminal],
    ['lumi-spec', f.repoDesc.spec],
    ['lumi-site', f.repoDesc.site],
  ]);
  const docs = ['instalar', 'servidor', 'teclado', 'arquitetura', 'contribuir'] as const;
</script>

<footer>
  <div class="in">
    <div class="b">
      <span class="brand"><Wordmark size={18} /> lumi</span>
      <p>{@html f.tagline}</p>
      <div class="lang"><LangSwitch {rest} variant="inline" /></div>
    </div>
    <nav aria-label={f.repos}>
      {#each repos as [r, d] (r)}
        <a href="https://github.com/ViniZap4/{r}" target="_blank" rel="noopener"><span>{r}</span> <small>{d}</small></a>
      {/each}
    </nav>
    <nav aria-label={f.docs} class="docs">
      {#each docs as d (d)}
        <a href={href(`/docs/${d}`)}>{f.links[d]}</a>
      {/each}
    </nav>
  </div>
</footer>

<style>
  footer { border-top: 1px solid var(--hairline-soft); margin-top: 48px; }
  .in { max-width: 1180px; margin: 0 auto; padding: 32px 16px 48px; display: grid; gap: 24px; grid-template-columns: 1fr; }
  @media (min-width: 800px) { .in { grid-template-columns: 1.2fr 1fr 0.8fr; } }
  .brand { display: inline-flex; gap: 8px; align-items: center; font-weight: 680; }
  p { color: var(--ink-3); font-size: 13.5px; margin-top: 6px; }
  nav { display: flex; flex-direction: column; gap: 4px; font-size: 13.5px; }
  nav a { color: var(--ink-2); }
  .lang { margin-top: 14px; }
  p :global(a) { color: var(--ink-2); }
  small { color: var(--ink-3); font-size: 12px; }
</style>
