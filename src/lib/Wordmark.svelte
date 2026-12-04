<script lang="ts">
  // The lumi mark: a page with one light (the lamp) at its edge.
  let { size = 22 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" class="mark">
  <rect x="3.5" y="2.5" width="17" height="19" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.55" />
  <rect x="3.5" y="5" width="2" height="7" rx="1" fill="var(--accent)" />
</svg>

<style>
  .mark { flex: none; color: var(--ink-1); }
</style>
