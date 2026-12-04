<script lang="ts">
  import K from './K.svelte';
  import { i18n } from '../i18n/i18n.svelte.ts';
  // rows: [keys, what it does, optional note (clients, exceptions)]
  let { rows, caption = '' }: { rows: [string, string, string?][]; caption?: string } = $props();
</script>

<div class="tablewrap">
  <table class="keys">
    {#if caption}<caption>{caption}</caption>{/if}
    <thead><tr><th scope="col">{i18n.m.docs.keyCol}</th><th scope="col">{i18n.m.docs.doesCol}</th></tr></thead>
    <tbody>
      {#each rows as [k, what, note], i (i)}
        <tr><td><K {k} /></td><td class="wrap">{what}{#if note}<small>{note}</small>{/if}</td></tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  caption { text-align: left; font-size: 13px; color: var(--ink-3); padding-bottom: 6px; }
  td:first-child { width: 1%; padding-right: 16px; white-space: nowrap; }
  @media (max-width: 560px) { td:first-child { white-space: normal; width: 44%; } }
  small { display: block; font-size: 12.5px; color: var(--ink-3); }
</style>
