<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Architecture from '../../../diagrams/Architecture.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Architecture</h1>
<p class="lede">The disk (markdown + YAML) is the source of truth. The server projects each note into a CRDT for live collaboration and mirrors the text back to the file. Clients keep replicas to work offline.</p>

<Figure caption="Overview: three clients, one server, Postgres and the disk.">
  <Architecture />
</Figure>

<h2>Server</h2>
<ul>
  <li>Go with Fiber, Postgres and yrs (Yjs's CRDT in Rust) through cgo. One room per note; the note's text is a <code>Y.Text</code> named <code>content</code>. The frontmatter stays outside the CRDT.</li>
  <li>Every applied update goes to the log; the log compacts into the snapshot every 200 rows or 1 MiB.</li>
  <li><code>fswatch</code> notices edits made directly on disk and merges them into the CRDT by diff.</li>
  <li>Per-book roles (Admin, Editor, Viewer, Commenter, and custom roles) checked in every handler.</li>
  <li>Sessions stored hashed; passwords with bcrypt cost 12; 30-day sessions.</li>
</ul>

<h2>Joining a note</h2>
<Figure caption="Empty first, then SyncStep2, then the edits.">
  <SyncFlow />
</Figure>

<h2>Offline and lineage</h2>
<p>Each note has a <code>crdt_epoch</code>: 32 opaque hex characters, compared only for equality. It changes only when the note starts a new history (create, delete and recreate, init from the file, copy the book) and never on edits, diffs, renames or compaction. Clients never merge a replica with a different epoch.</p>
<Figure caption="The decision when the network comes back.">
  <OfflineFlow />
</Figure>
<div class="tablewrap"><table>
  <thead><tr><th>Code</th><th>Meaning</th></tr></thead>
  <tbody>
    <tr><td><code>4401</code></td><td class="wrap">invalid session; with <code>ticket_stale</code>, the epoch changed between the ticket and the connection</td></tr>
    <tr><td><code>4403</code></td><td class="wrap">no permission; <code>read_only</code> is final</td></tr>
    <tr><td><code>4404</code></td><td class="wrap">note deleted</td></tr>
    <tr><td><code>4409</code></td><td class="wrap">the client closes it itself: the replica is from another lineage</td></tr>
    <tr><td><code>1012</code></td><td class="wrap"><code>mirror_rebuild</code>: the mirror rebuilt the note, join again empty</td></tr>
  </tbody>
</table></div>

<h2>Books and servers</h2>
<Figure caption="Accounts, books, mirrors and publishing.">
  <BooksModel />
</Figure>

<h2>One keymap</h2>
<Figure caption="Keys are a shared contract too.">
  <KeymapMap />
</Figure>

<h2>Shared contracts</h2>
<p>The <code>lumi-spec</code> repository holds the conformance vectors every client runs in CI: CRDT protocol, book status, animation springs, keys, LFM, dates and the operations. When a spec and a vector disagree, both get fixed in the same PR.</p>

<h2>Budgets</h2>
<ul>
  <li>Keystroke → paint: p95 ≤ 8.3 ms on a 20 KB note (one frame at 120 Hz).</li>
  <li>Idle: zero frames; on the web, under 1% of one core.</li>
  <li>Server: apply an update and fan it out, p50 ≤ 2 ms and p99 ≤ 10 ms.</li>
</ul>
