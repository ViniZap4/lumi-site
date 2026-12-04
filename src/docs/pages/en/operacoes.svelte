<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import OpsFlow from '../../../diagrams/OpsFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Operations (lumi-ops/1)</h1>
<p class="lede">Everything that changes a note in a structured way (moving a card, checking a task, creating a sprint, connecting two nodes) is an <strong>operation</strong> from a single registry. Each one has a pure planner that returns minimal edits and the exact inverse.</p>

<Figure caption="From request to undo: the same planner serves the live client and the server's executor.">
  <OpsFlow />
</Figure>

<h2>The registry</h2>
<ul>
  <li><code>ops/registry.json</code> in <code>lumi-spec</code>, version 1.6.0: <strong>64 operations</strong>, 52 writes and 12 reads.</li>
  <li>Each one declares its permissions, whether it is destructive, whether it is idempotent, its scope (note, several notes, book) and its arguments as JSON Schema.</li>
  <li>From it come the MCP tools, the CLI verbs, the palette commands and the TypeScript and Swift types.</li>
  <li>Families: reading, dates, notes, links, tasks, cards, lanes, boards, projects and sprints, canvas, outline (mind map) and templates.</li>
</ul>

<h2>Planners</h2>
<pre>plan(text, args, ctx) → &#123; edits, inverse, result &#125;</pre>
<ul>
  <li>Pure and deterministic: the date and the id seed come from <code>ctx</code>. Implemented in Go, TypeScript and Swift, held to the same vectors.</li>
  <li>Edits in UTF-16, sorted, disjoint and minimal, never splitting a surrogate pair.</li>
  <li>Content addresses: a card is <code>&#123;lane, h, i&#125;</code> (an FNV-1a hash of its lines) or a <code>^id</code>. If the target changed, the answer is <code>409 stale_address</code> with the new address; nothing is guessed.</li>
  <li>Budget: ≤ 1 ms on a 500-card board, ≤ 3 ms on a 1,000-node canvas.</li>
</ul>

<h2>The executor</h2>
<p><code>POST /api/vaults/:vault/ops</code> takes up to 100 operations:</p>
<ol>
  <li>Validates each one against the schema; one error and nothing is applied.</li>
  <li>Checks permissions: role ∩ token scope ∩ AI ceiling. Mirror: <code>403 mirror_read_only</code>. Wrong epoch: <code>409 lineage_changed</code>.</li>
  <li>Groups by note, locks the room and applies all of a note's edits in one yrs transaction.</li>
  <li>Persists, fans out to live clients and mirrors to disk like any other edit.</li>
  <li>Replies with the <code>changeset_id</code>; across different notes there can be partial success (<code>207</code>).</li>
</ol>

<h2>Changesets and undo</h2>
<ul>
  <li>Every write without a live session becomes a changeset whose inverse is kept for 30 days.</li>
  <li><code>POST /api/changesets/:id/revert</code> applies the inverse after checking that the text has not diverged. The revert is a changeset too (origin <code>…:revert</code>).</li>
  <li>The origin comes from the credential, never from the body: <code>op:web</code>, <code>op:tui</code>, <code>op:apple</code>, <code>op:cli</code>, or <code>ai:mcp</code>, <code>ai:mac</code>…</li>
  <li>Idempotency: the same <code>idempotency_key</code> with the same body replays the stored response (24 h), with the same generated ids.</li>
  <li>In the live client, the operation runs in a transaction with origin <code>lumi:op</code>: one operation, one undo step.</li>
</ul>
