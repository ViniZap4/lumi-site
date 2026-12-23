<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Books and accounts</h1>
<p class="lede">A <strong>book</strong> is a portable folder of notes. In code and in the API it is called <code>vault</code>; in the interface, book. A book is either <strong>local</strong> (only on your device) or <strong>linked</strong> to an account on a server.</p>

<Figure caption="Accounts are server + username; each linked book points to exactly one account.">
  <BooksModel />
</Figure>

<h2>Accounts</h2>
<ul>
  <li>An account is the pair <code>(server_url, username)</code>. You can have several, even two on the same server. There is no central identity.</li>
  <li>The URL is normalized: lowercase, no default port, no trailing slash. <code>http</code> only for localhost, private IPs and <code>*.local</code>.</li>
  <li>On the Mac, the app and the terminal read the same accounts from <code>~/.config/lumi/accounts.yaml</code>, which holds no secrets. Sessions live in the Keychain (app) and in <code>tokens.yaml</code> with mode 0600 (terminal).</li>
</ul>

<h3>Switching accounts</h3>
<ul>
  <li><strong>Web:</strong> <kbd>Space</kbd> <kbd>u</kbd>, or the account name in the top bar. The list is grouped by server, with the cursor on the account you used before: <kbd>Enter</kbd> switches, and <kbd>x</kbd> asks before signing out.</li>
  <li><strong>Terminal:</strong> <kbd>g</kbd> <kbd>a</kbd> opens accounts and servers.</li>
  <li>Switching does not end the other session. Home still shows the books of every account.</li>
  <li>If the host <a href="/en/docs/servidor">fixed the server address</a>, the web asks for no address and only takes accounts on that server.</li>
</ul>

<h3>Device link (app ⇄ terminal)</h3>
<ol>
  <li>The requester generates a secret held only in memory and leaves a request in <code>~/.config/lumi/link/</code>.</li>
  <li>The side holding the session sees the request. The app <strong>always asks</strong>: “lumi in Terminal wants to sign in as alice on …”.</li>
  <li>Once approved, a single-use code valid for 120 s is issued; the requester exchanges it for its own session, revocable on its own.</li>
</ol>
<p>Signing out has three levels: “Sign out” (this app; on the web “Sign out of this device”), “Sign out on this Mac (app + Terminal)” (ends the device's sessions) and “Remove account”.</p>

<h2>Books</h2>
<p>The device's book list lives in <code>~/.config/lumi/books.yaml</code>, written byte for byte the same by the app and the terminal. The web keeps the same model in IndexedDB, with linked books only.</p>
<ul>
  <li><strong>Local</strong>: a folder. Always “Not linked”.</li>
  <li><strong>Linked</strong>: points to a server, an account and a <code>vault_id</code>. A book federated across two servers shows up once, linked to its home server.</li>
  <li>Renaming a linked book renames it for everyone (needs the <code>vault.manage</code> permission).</li>
  <li><kbd>g</kbd> <kbd>b</kbd> opens the books level (accounts → books); <kbd>[</kbd> and <kbd>]</kbd> move from one book to the next; <kbd>g</kbd> <kbd>1</kbd>…<kbd>9</kbd> jump straight to one.</li>
</ul>

<h3>Uploading a folder to a server</h3>
<pre>lumi books link ~/notes --server https://your-server.example --create --dry-run
lumi books link ~/notes --server https://your-server.example --create
lumi books link ~/notes --server https://your-server.example --into team</pre>
<p><code>--create</code> makes a new book on the server; <code>--into</code> merges the folder into one that exists. The terminal shows what leaves the device and asks about each conflict before sending. If it stops halfway, <code>--resume</code> continues.</p>

<h3>Book settings</h3>
<p>On the web, <kbd>Space</kbd> <kbd>b</kbd> opens the book's settings; device, accounts and books share one screen, with a search.</p>

<h2>Sync status</h2>
<p>Each book shows a single signal. When all is well, there is no text at all.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Status</th><th>When</th><th>Signal</th></tr></thead>
  <tbody>
    <tr><td>Not linked</td><td class="wrap">local book</td><td class="wrap">folder icon</td></tr>
    <tr><td>Sign-in needed</td><td class="wrap">no session, a 401 or the session was ended</td><td class="wrap">amber dot + “sign in”</td></tr>
    <tr><td>Error</td><td class="wrap">three failures in a row that are not network failures</td><td class="wrap">red dot + “error”</td></tr>
    <tr><td>Offline</td><td class="wrap">no network or the feed is disconnected</td><td class="wrap">hollow dot + “offline · pending N”</td></tr>
    <tr><td>Syncing</td><td class="wrap">catching up with the server or with edits awaiting confirmation</td><td class="wrap">a dot that breathes while bytes are in flight (10 s at most)</td></tr>
    <tr><td>Read-only</td><td class="wrap">up to date, no permission to edit</td><td class="wrap">padlock</td></tr>
    <tr><td>Up to date</td><td class="wrap">caught up, nothing pending</td><td class="wrap">calm dot, no text</td></tr>
  </tbody>
</table></div>
<p>A change from someone else makes the signal ring once; when your local replica is saved, it “exhales” once. More than one pulse within 4 s becomes one. <kbd>g</kbd> <kbd>s</kbd> opens the details: server, account, role, recent errors and agent activity.</p>

<h2>How clients stay up to date</h2>
<ul>
  <li>Each account opens an SSE feed, <code>GET /api/events</code>, with events such as <code>vault.head</code>, <code>vault.revoked</code> and <code>session.ended</code>, and a ping every 25 s.</li>
  <li>When a book's <code>seq</code> moves forward, the client asks for <code>GET /api/vaults/:id/changes?after=N</code>. A <code>410 resync_required</code> response means rebuilding the whole list.</li>
  <li>On connect, the client always reconciles from the <code>hello</code> event: nothing depends on never missing an event.</li>
</ul>
