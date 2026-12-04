<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Collaboration and offline</h1>
<p class="lede">Web and Mac edit live through Yjs, a CRDT: everyone's edits merge without conflict. The terminal edits in your <code>$EDITOR</code> and sends over REST with a three-way diff. In every case, what's on disk stays markdown.</p>

<h2>Joining a note</h2>
<Figure caption="The five rules: never seed; join empty and edit only after SyncStep2; ranged ops only; one replica per note; opaque editors merge three-way.">
  <SyncFlow />
</Figure>
<ul>
  <li>The WebSocket ticket is single-use, valid for 30 s, and goes in the URL as <code>?ticket=</code>. A read ticket (<code>mode: "read"</code>) serves Viewers and mirrors: the socket never sends changes.</li>
  <li>Each keystroke becomes the minimal edit (delete/insert over a range) in one transaction. Undo only reverts your own edits.</li>
  <li>The server mirrors the text to the <code>.md</code> file 500 ms after the last edit.</li>
</ul>

<h2>Presence</h2>
<ul>
  <li>Other people's cursors keep their mode (a block in NORMAL, a bar in INSERT) and glide to their new spot in 220 ms at most. The name shows when the cursor moves and fades after 1.5 s; a cursor idle for 12 s dims.</li>
  <li>A remote edit flashes once (700 ms), only if it is in the visible part of the note.</li>
  <li>Up to three people show as initials on the bottom line; beyond that they become a counter.</li>
  <li>An AI agent is just one more presence: its own name, color and cursor.</li>
</ul>

<h2>Offline</h2>
<Figure caption="The replica keeps the note; the crdt_epoch decides whether it can merge.">
  <OfflineFlow />
</Figure>
<ul>
  <li>After the first SyncStep2, each note has a replica: IndexedDB <code>lumi-offline</code> on the web, <code>Application Support/lumi/replicas/</code> on the Mac.</li>
  <li>A cold open with no network works and is editable. “Pending N” counts the edits the server hasn't confirmed yet.</li>
  <li>Receiving SyncStep2 doesn't prove the server stored everything: the replica is only cleared after a confirmation (the Mac sends a probe; the web checks <code>/state-vector</code>).</li>
  <li><strong>LGPD</strong> (Brazil's data protection law): signing out, having the session ended or losing access to the book wipes the replicas, after offering an export.</li>
</ul>

<h2>Terminal: three-way</h2>
<ol>
  <li><code>GET …/snapshot</code> brings the text, the state and the <code>crdt_epoch</code>; lumi keeps that base.</li>
  <li>You edit in <code>$EDITOR</code> for as long as you like, even offline.</li>
  <li><code>POST …/diff</code> sends the edited text with the <code>base_state</code>. The server applies your diff on top of the base and merges it with what changed live in the meantime.</li>
  <li>The merged text comes back and is written to the <code>.md</code>. The epoch is checked before every push.</li>
</ol>
