<h1 id="doc-title" tabindex="-1">Mirrors and publishing</h1>
<p class="lede">lumi servers federate. Besides two-way replication, a book can have a <strong>mirror</strong>: a read-only copy on another server that receives everything from home and never sends anything back. A mirror can <strong>publish</strong> the book for anonymous reading.</p>

<h2>Federation</h2>
<ul>
  <li>Each server has an Ed25519 key pair. A federation link binds the same book (same UUID) on two servers: one is <em>home</em>, the other follows.</li>
  <li>Home creates a single-use invite (7 days); on the other side, only an operator (<code>LUMI_FEDERATION_OPERATORS</code>) can accept it.</li>
  <li>Home enforces a per-link permission ceiling on everything the other server sends. Rejected frames are dropped and audited.</li>
  <li>Only home seeds the text; the follower adopts home's <code>crdt_epoch</code>.</li>
</ul>

<h2>Mirrors (read-only)</h2>
<ul>
  <li>The flow is one-way, home → mirror. If the mirror tries to send content, home closes the link.</li>
  <li>On the mirror, every role is capped at read and export: any write gets <code>403 mirror_read_only</code>. The book shows “Mirror of &lt;home&gt; · read-only”.</li>
  <li>Reading is live, through a read ticket. If a note diverges, the mirror rebuilds it; a daily pass rewrites files that changed on disk.</li>
  <li>Deletions have a deadline to reach the mirror (<code>LUMI_MIRROR_ERASURE_SLA</code>, default 24 h).</li>
  <li>Promoting a mirror to an independent home is CLI only: <code>lumi-server mirror promote &lt;book&gt; --confirm</code>.</li>
</ul>

<h2>Publishing</h2>
<ol>
  <li>The owner, on home, allows publishing when inviting the mirror and picks the scope: only marked notes (<code>publish: true</code>, the default; “Publish” on each note), a folder, or everything.</li>
  <li>Home filters out everything outside the scope: those notes never reach the mirror.</li>
  <li>The mirror's operator sets <code>LUMI_PUBLISH_ENABLED=true</code> and runs <code>lumi-server publish enable &lt;book&gt; --slug s</code>.</li>
  <li>The book shows up at <code>/p/&lt;slug&gt;</code>: anonymous, no cookies, no referer, limited to 60 requests per minute per IP.</li>
</ol>
<p>By default it sends <code>X-Robots-Tag: noindex, nofollow</code>. To show up in search engines, both the owner <em>and</em> the operator (<code>--robots index</code>) have to allow it.</p>

<h2>Sealed books</h2>
<div class="callout soon"><span class="t">Proposed design, not implemented yet</span>End-to-end encrypted books are designed in the spec (<code>docs/SPEC-ESPELHO-SELADO.md</code>, part B), with some owner decisions already made: a mandatory recovery key, paths and titles encrypted too, and sealing is optional per book. No phase has been implemented yet.</div>
