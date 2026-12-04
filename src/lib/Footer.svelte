<script lang="ts">
  import Wordmark from './Wordmark.svelte';
  const repos = [
    ['lumi', 'monorepo'],
    ['lumi-server', 'servidor'],
    ['lumi-web', 'web'],
    ['lumi-apple', 'Mac'],
    ['lumi-tui', 'terminal'],
    ['lumi-spec', 'specs e vetores'],
    ['lumi-site', 'este site'],
  ];
</script>

<footer>
  <div class="in">
    <div class="b">
      <span class="brand"><Wordmark size={18} /> lumi</span>
      <p>Notas local-first em markdown. Licença MIT.</p>
    </div>
    <nav aria-label="Repositórios">
      {#each repos as [r, d] (r)}
        <a href="https://github.com/ViniZap4/{r}" target="_blank" rel="noopener"><span>{r}</span> <small>{d}</small></a>
      {/each}
    </nav>
    <nav aria-label="Documentação" class="docs">
      <a href="/docs/instalar">Instalar</a>
      <a href="/docs/servidor">Hospedar</a>
      <a href="/docs/teclado">Teclado</a>
      <a href="/docs/arquitetura">Arquitetura</a>
      <a href="/docs/contribuir">Contribuir</a>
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
  small { color: var(--ink-3); font-size: 12px; }
</style>
