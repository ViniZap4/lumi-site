<script lang="ts">
  // "Space n t" → three keycaps; "j/k" → two, with a slash between.
  let { k }: { k: string } = $props();
  const parts = $derived(k.split(' '));
</script>

<span class="k">{#each parts as p, i (i)}{#if (p === '/' && parts.length > 1) || p === '·' || p === 'ou'}<span class="sep">{p}</span>{:else}<kbd>{p}</kbd>{/if}{/each}</span>

<style>
  .k { display: inline-flex; gap: 3px; align-items: center; flex-wrap: nowrap; white-space: nowrap; }
  @media (max-width: 560px) { .k { flex-wrap: wrap; row-gap: 4px; } }
  .sep { color: var(--ink-3); font-size: 12px; margin: 0 2px; }
</style>
