<h1 id="doc-title" tabindex="-1">Webhooks</h1>
<p class="lede">A webhook tells another system when something changes in a book. Only ids leave lumi: never a path, a title or text. The receiver uses the <a href="/en/docs/api">API</a>, with its own credential, to read the rest.</p>

<h2>Turning it on</h2>
<ol>
  <li>Whoever hosts the server sets <code>LUMI_WEBHOOKS_ENABLED=true</code> and a <code>LUMI_SECRET_KEY</code>. It is off by default. With Compose, <a href="/en/docs/configuracao">add both to the <code>server</code> service</a>.</li>
  <li>On the web, a book admin opens Book settings → <strong>Integrations</strong> and presses <kbd>a</kbd>.</li>
  <li>Enter an https address and the events. lumi sends a test, and the destination must answer with the challenge it received.</li>
  <li>Keep the secret (<code>whsec_…</code>): it is shown once.</li>
</ol>
<p>Each book takes up to 10 webhooks. Addresses on a private network only pass if the operator lists them in <code>LUMI_WEBHOOK_ALLOW</code>.</p>

<h2>What arrives</h2>
<pre>&#123;"id": "evt_…", "type": "issue.changed", "version": 1,
 "book": "…", "sub_seq": 1842, "occurred_at": "2026-12-17T21:04:05Z",
 "actor": "…", "origin": "user",
 "data": &#123;"note_id": "lan-12", "kind": "issue", "key": "LAN-12", "fields": ["status"]&#125;&#125;</pre>
<ul>
  <li>Events: <code>note.created</code>, <code>note.updated</code>, <code>note.moved</code>, <code>note.deleted</code>, <code>issue.changed</code>, <code>comment.added</code>, <code>file.put</code>, <code>changeset.applied</code> and others. Ignore types and fields you do not know.</li>
  <li>Restricted folders are never included, not even as ids.</li>
  <li>Agent tokens cannot create webhooks.</li>
</ul>

<h2>Checking the signature</h2>
<p>The signature follows Standard Webhooks: the <code>webhook-id</code>, <code>webhook-timestamp</code> and <code>webhook-signature</code> headers, with HMAC-SHA256. Refuse times more than 5 minutes off and drop a repeated <code>webhook-id</code>. When you change the secret, both are valid for a while (24 h, unless you change it).</p>

<h2>Failures</h2>
<ul>
  <li>Delivery happens at least once: expect repeats.</li>
  <li>If the destination fails, lumi tries again at growing intervals for up to 3 days. After that the delivery is kept for 14 days, and you can send it again.</li>
  <li>A destination that fails for 5 days is turned off. Answering <code>410</code> ends the webhook.</li>
</ul>

<h2>Rather fetch?</h2>
<p><code>GET /api/vaults/:vault/events?after=N</code> returns the same events in order. Turn the book's log on in the same Integrations screen. Events are kept for 30 days, unless the operator changes it. The full guide is <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</p>
