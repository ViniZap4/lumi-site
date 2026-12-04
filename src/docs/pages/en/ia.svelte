<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import AiFlow from '../../../diagrams/AiFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">AI that asks first</h1>
<p class="lede">lumi works fully without AI. When you turn it on, an agent joins as one more presence, with its own credential, limits worked out by the server, and a person in the loop for anything destructive.</p>

<Figure caption="What an agent can do is the intersection of three things, minus a fixed floor. Anything risky waits for a person.">
  <AiFlow />
</Figure>

<h2>Where the AI runs</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Runtime</th><th>What it is</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>R1 · <code>lumi mcp</code></td><td class="wrap">your Claude Code talks to lumi over MCP (stdio) and the CLI. lumi never touches a model key.</td><td>ready</td></tr>
    <tr><td>R2 · Mac</td><td class="wrap">in the app: on-device Apple Intelligence, your Anthropic key, or local Ollama. Off by default.</td><td>ready</td></tr>
    <tr><td>R3 · terminal</td><td class="wrap"><code>lumi ai</code> with your key or Ollama.</td><td>ready</td></tr>
    <tr><td>R4 · server</td><td class="wrap">an optional agent on the server, with the admin's key.</td><td><span class="pill soon">not yet</span></td></tr>
  </tbody>
</table></div>

<h2>Agent tokens</h2>
<ul>
  <li><code>lpk_</code> + 43 characters, shown once; the server keeps only the hash. Created only from one of your sessions, in Settings → AI and agents.</li>
  <li>Each token has a runtime, a provider, books (or all of them) and a scope: <code>read ⊂ write ⊂ destructive</code>. It lasts 90 days by default (365 at most); up to 20 active.</li>
  <li>Every call carries <code>Authorization: Bearer lpk_…</code> and <code>Lumi-Agent-Run</code>, a run id created by the harness, never by the model.</li>
  <li>Agent tokens can't open a WebSocket, the feed, federation or admin.</li>
</ul>

<h2>Per-book policy and consent</h2>
<ul>
  <li><code>ai_policy</code>: <code>off</code>, <code>read</code> or <code>allowed</code>. If unset, a personal book is <code>allowed</code> and a shared or federated book is <code>off</code>.</li>
  <li>Before sending text to a provider, lumi asks: “Use AI in this book?” — <em>Always in this book</em>, <em>Just this once</em> (1 h) or <em>No</em>. Your answers go into a log you can export and delete.</li>
  <li>A fixed floor, never opened to agents: members, roles, invites, <code>vault.manage</code>, deleting the book, federation, export, audit, admin, tokens, policy and approvals.</li>
</ul>

<h2>Human confirmation</h2>
<ol>
  <li>A destructive write, or one from a <strong>tainted</strong> run (one that read a shared book or external content), gets <code>409 needs_confirmation</code>. The request is valid for 120 s.</li>
  <li>Your apps show “Approve” / “Decline”. Approving takes a click: <kbd>Enter</kbd> never approves, and on the Mac the button only arms after 0.8 s. In the terminal, <code>lumi ai approve</code> requires a real terminal.</li>
  <li>The agent resends the same request with the single-use <code>confirm_token</code>.</li>
</ol>
<p>Every agent write is a changeset with origin <code>ai:&lt;runtime&gt;</code> and an “Undo AI change”; the activity shows up in <kbd>g</kbd> <kbd>s</kbd>. Limit: 60 writes per minute per token.</p>

<h2>In the editor (Mac)</h2>
<p><kbd>g</kbd> <kbd>a</kbd> + a motion (for example <code>gaiw</code>) summarizes, rewrites, translates, continues, explains or fixes the text, showing the proposal as a diff you accept whole, hunk by hunk, or decline. <kbd>g</kbd> <kbd>A</kbd> or <kbd>Space</kbd> <kbd>a</kbd> <kbd>a</kbd> opens the chat. Sealed books, once they exist, will only accept on-device AI.</p>
