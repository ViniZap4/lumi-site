<h1 id="doc-title" tabindex="-1">API</h1>
<p class="lede">A summary to get your bearings. The full surface is in <a href="https://github.com/ViniZap4/lumi/blob/main/SPEC.md">SPEC.md</a> and the normative client protocol in <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">CRDT-CLIENT-PROTOCOL.md</a>.</p>

<h2>Authentication</h2>
<ul>
  <li><code>POST /api/auth/login</code> returns a session token. REST sends <code>X-Lumi-Token</code> or <code>Authorization: Bearer</code>.</li>
  <li>The <a href="/en/docs/admin">panel</a> decides whether sign-up is open or by invite only: <code>GET /api/invites/:token</code> and <code>POST /api/invites/:token/accept</code>.</li>
  <li>10 wrong passwords lock the account; only someone who enters the right password during the lock gets <code>423 account_locked</code> with <code>Retry-After</code>.</li>
  <li>Device links: <code>POST /api/auth/device-links</code> and <code>/redeem</code> (PKCE). <code>POST /api/auth/logout &#123;"scope":"device"&#125;</code> signs out the whole device.</li>
  <li>Token exchange for a trusted backend: <code>POST /api/auth/exchange</code> (RFC 8693), off by default. The session is short, cannot be renewed and cannot create tokens or reach the admin.</li>
</ul>

<h2>Books and notes</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Route</th><th>What for</th></tr></thead>
  <tbody>
    <tr><td><code>GET /api/vaults</code></td><td class="wrap">the account's books</td></tr>
    <tr><td><code>GET /api/vaults/:vault/notes</code></td><td class="wrap">the book's notes</td></tr>
    <tr><td><code>GET …/notes/:id/snapshot</code></td><td class="wrap">text, state and epoch (the diff base)</td></tr>
    <tr><td><code>POST …/notes/:id/diff</code></td><td class="wrap">three-way merge with <code>base_state</code></td></tr>
    <tr><td><code>GET …/notes/:id/state-vector</code></td><td class="wrap">cheap ack and lineage probe</td></tr>
    <tr><td><code>POST …/notes/:id/ws-ticket</code></td><td class="wrap">WebSocket ticket, <code>&#123;"mode":"edit"|"read"&#125;</code>, 30 s</td></tr>
    <tr><td><code>GET …/changes?after=N</code></td><td class="wrap">what changed since seq N; <code>410 resync_required</code></td></tr>
    <tr><td><code>PUT/GET/DELETE …/files/*path</code></td><td class="wrap">attachments (up to <code>LUMI_MAX_FILE_MB</code>)</td></tr>
    <tr><td><code>POST …/ops</code></td><td class="wrap"><a href="/en/docs/operacoes">operations</a> executor</td></tr>
    <tr><td><code>POST /api/changesets/:id/revert</code></td><td class="wrap">undo a changeset</td></tr>
  </tbody>
</table></div>

<h2>Real time</h2>
<ul>
  <li><strong>WebSocket</strong> <code>…/notes/:id/sync?ticket=…</code>: binary y-protocols v1, frames up to 1 MiB, ping every 15 s. <code>?token=</code> is deprecated. A present <code>Origin</code> must be in <code>LUMI_ALLOWED_ORIGINS</code>; with no Origin (native apps), the ticket decides.</li>
  <li><strong>SSE</strong> <code>GET /api/events</code>, per account, header auth only: <code>hello</code>, <code>vault.head</code>, <code>vault.access</code>, <code>vault.updated</code>, <code>vault.revoked</code>, <code>session.ended</code>, <code>reconnect</code>, <code>ai.changeset</code>, <code>ai.confirm</code>; ping every 25 s.</li>
</ul>

<h2>Other</h2>
<ul>
  <li>Calendar: <code>/api/calendars</code> and the public feed <code>/api/calendars/&lt;lpc_…&gt;.ics</code> (<a href="/en/docs/datas">Dates</a>).</li>
  <li>Agents: <code>/api/agent-tokens</code>, <code>/api/ai/confirmations/:id/approve|deny</code> (<a href="/en/docs/ia">AI</a>).</li>
  <li>A book’s events for other systems: <a href="/en/docs/webhooks">webhooks</a> and <code>GET /api/vaults/:vault/events?after=N</code>.</li>
  <li>Site icons: <code>GET /api/favicons/:host</code>, authenticated, SSRF-guarded and cached on disk.</li>
  <li>Publishing: <code>GET /api/public/books/:slug</code> and <code>…/notes/:id</code>, anonymous.</li>
  <li>Health: <code>/healthz</code>, <code>/readyz</code>. Admin: <code>/admin/v1</code> on a separate listener (<a href="/en/docs/admin">Admin</a>).</li>
  <li>Writing a client or connecting a backend? The guide is <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</li>
</ul>
