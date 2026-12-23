<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Collaboration and offline</h1>
<p class="lede">Web and Mac edit live through Yjs, a CRDT: everyone's edits merge without conflict. The terminal sends when you save, over REST, with a three-way diff. In every case, what's on disk stays markdown.</p>

<h2>What is live</h2>
<div class="tablewrap"><table>
  <thead><tr><th>What</th><th>Web and Mac</th><th>Terminal</th></tr></thead>
  <tbody>
    <tr><td>A note's text</td><td class="wrap">live, keystroke by keystroke, with each person's cursor and name</td><td class="wrap">the file updates when the server says so; your text goes when you save</td></tr>
    <tr><td>Kanban board (a note)</td><td class="wrap">live. On the web you see which card each person is on and the card they are dragging; the Mac does not show this yet, nor tell others</td><td class="wrap">same as text</td></tr>
    <tr><td>Canvas</td><td class="wrap">live; a move is saved when you let go of the node. On the web, others see your pointer, your selection and the node while you drag it; on the Mac, not yet</td><td class="wrap">read-only on screen; the file updates</td></tr>
    <tr><td>Project views</td><td class="wrap">read again about 1 to 2 seconds after a change. On the web you see which issue each person is on and what they are dragging</td><td class="wrap">follow the files</td></tr>
  </tbody>
</table></div>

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
  <li>Other people's cursors keep their mode (a block in NORMAL, a bar in INSERT) and glide to their new spot in 220 ms at most. The name shows beside the cursor when it moves and fades after 1.5 s; a cursor idle for 12 s dims.</li>
  <li>A remote edit flashes once (700 ms), only if it is in the visible part of the note.</li>
  <li>Up to three people show as initials on the bottom line; beyond that they become a counter.</li>
  <li>On the web, canvases, kanban boards and projects also show who is there. Nothing in a restricted folder shows to people who cannot see it.</li>
  <li>An AI agent is just one more presence: its own name, color and cursor.</li>
</ul>

<h2>Offline</h2>
<Figure caption="The replica keeps the note; the crdt_epoch decides whether it can merge.">
  <OfflineFlow />
</Figure>
<ul>
  <li>After the first SyncStep2, each note has a replica: IndexedDB <code>lumi-offline</code> on the web, <code>Application Support/lumi/replicas/</code> on the Mac.</li>
  <li>A cold open with no network works and is editable. “Pending” marks the edits the server hasn't confirmed yet.</li>
  <li>Receiving SyncStep2 doesn't prove the server stored everything: the replica is only cleared after a confirmation (the Mac sends a probe; the web checks <code>/state-vector</code>).</li>
  <li>If typed text is lost on its way to the server, the web usually notices in about 5 seconds and reconnects. A lost deletion is only sent again on the next connection.</li>
  <li><strong>LGPD</strong> (Brazil's data protection law): signing out, having the session ended or losing access to the book wipes the replicas, after offering an export.</li>
</ul>

<h2>Terminal: three-way</h2>
<ol>
  <li><code>GET …/snapshot</code> brings the text, the state and the <code>crdt_epoch</code>; lumi keeps that base.</li>
  <li>You edit, in lumi’s editor or in your <code>$EDITOR</code>, for as long as you like, even offline.</li>
  <li><code>POST …/diff</code> sends the edited text with the <code>base_state</code>. The server applies your diff on top of the base and merges it with what changed live in the meantime.</li>
  <li>The merged text comes back and is written to the <code>.md</code>. The epoch is checked before every push.</li>
</ol>

<h3>When the server comes back from a backup</h3>
<p>If the text on your device is newer than the restored server's, the terminal keeps yours in a copy. Notes the server does not have stay in the folder: <code>lumi vault sync</code> lists the ones it recognizes and does not send them. A new canvas in the folder goes with <code>--new-canvas "folder/x.canvas"</code>.</p>
