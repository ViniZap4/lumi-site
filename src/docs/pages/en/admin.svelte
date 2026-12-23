<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Admin panel and CLI</h1>
<p class="lede">Server administration lives outside the public API: its own API at <code>/admin/v1</code> on a separate listener, a web panel that talks to it, and the binary's own CLI.</p>

<h2>Admin API</h2>
<ul>
  <li>Turn it on with <code>LUMI_ADMIN_ADDR</code> (e.g. <code>127.0.0.1:8081</code>). It has no TLS of its own: keep it on loopback or behind a proxy.</li>
  <li>Authenticates with <code>Bearer lpa_…</code> (token) or <code>Bearer lps_…</code> (admin session).</li>
  <li><code>lpa_</code> tokens are only minted by the CLI and shown once; the database keeps only the SHA-256. Default validity 30 days, 1 year at most.</li>
</ul>
<pre>lumi-server token create panel --ttl 30d
<span class="c"># in Docker:</span>
docker compose exec server /lumi-server token create panel</pre>

<p>The API contract is in <a href="https://github.com/ViniZap4/lumi-server/blob/main/docs/openapi/admin-v1.yaml" rel="noopener"><code>admin-v1.yaml</code></a> (OpenAPI). Within v1 it only gains fields and routes.</p>

<h2>Admin login with a password</h2>
<p>People with the <code>server_admin</code> flag sign in to the panel with username and password (the first-boot admin already has it). The <code>lps_</code> session lasts 12 h, with no renewal, under the same lockout rules as the normal login: 10 wrong passwords lock the account.</p>
<pre>lumi-server admin grant ana
lumi-server admin revoke ana     <span class="c"># won't remove the last admin</span>
lumi-server admin list</pre>

<h2>Panel</h2>
<ul>
  <li>SvelteKit in BFF mode: the credential stays in the panel's process; the browser gets a <code>__Host-lumi_admin</code> cookie (HttpOnly, SameSite=Strict, up to 12 h). Restarting the panel signs everyone out.</li>
  <li>CSP with a nonce and an Origin check on every change.</li>
  <li>Six areas: overview, people, books, organization, sign-in and server. Each area's pages are tabs, and a list opens the details beside it. On a phone, tables fold into cards.</li>
  <li>The audit tells each event as a sentence and exports CSV.</li>
</ul>
<KeyTable rows={[
  ['g + letter', 'go to a page'],
  ['[ / ]', 'previous / next tab'],
  ['h / l', 'menu / content'],
  ['b', 'open or fold the menu'],
  ['/', 'search'],
  ['f', 'hints'],
  ['a / m', 'add / more actions'],
  ['x', 'export CSV', 'in the audit'],
]} />

<h3>Open or closed sign-up</h3>
<p>Under <strong>Sign-in → Policies</strong>, choose who can create an account: anyone with the address, or only people with an invite. It applies right away, with no restart, and wins over the <code>LUMI_REGISTRATION</code> variable. Opening it asks for your password again. Closing it does not stop invites, accounts made by the admin, or people who sign in with a provider. With sign-up closed, the web and the Mac hide “Create account”.</p>
<pre>lumi-server policy set registration invite-only</pre>

<h3>What else it does</h3>
<ul>
  <li>Shows and changes the people in each book and their roles.</li>
  <li>Sets up <a href="/en/docs/empresas">identity providers</a> and answers access requests.</li>
  <li>Shows and stops <a href="/en/docs/webhooks">webhooks</a>, federations and trusted servers.</li>
</ul>

<h2>CLI</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Command</th><th>Does</th></tr></thead>
  <tbody>
    <tr><td><code>status [--json]</code></td><td class="wrap">server status</td></tr>
    <tr><td><code>token create|list|revoke</code></td><td class="wrap"><code>lpa_</code> tokens</td></tr>
    <tr><td><code>user list|show|create|password</code></td><td class="wrap">users</td></tr>
    <tr><td><code>user disable|enable|unlock</code></td><td class="wrap">disable, enable, unlock</td></tr>
    <tr><td><code>user delete &lt;u&gt;</code></td><td class="wrap">erasure (LGPD); <code>--delete-owned-vaults</code> takes the books with it</td></tr>
    <tr><td><code>user mfa-reset &lt;u&gt;</code></td><td class="wrap">removes every second factor (break-glass) and ends the user's sessions</td></tr>
    <tr><td><code>session list|revoke</code></td><td class="wrap">sessions</td></tr>
    <tr><td><code>vault list|show|delete</code></td><td class="wrap">books</td></tr>
    <tr><td><code>federation list|status|pause|resume|revoke</code></td><td class="wrap">federation links</td></tr>
    <tr><td><code>mirror list|status|resync|pause|resume</code></td><td class="wrap">mirrors; <code>mirror promote &lt;book&gt; --confirm</code></td></tr>
    <tr><td><code>publish enable|disable|list</code></td><td class="wrap">publishing (needs <code>LUMI_PUBLISH_ENABLED=true</code>)</td></tr>
    <tr><td><code>org create|show</code></td><td class="wrap">the organization (<a href="/en/docs/empresas">Organizations and access</a>)</td></tr>
    <tr><td><code>policy show|set</code></td><td class="wrap"><code>registration open|invite-only</code>, <code>password_login enabled|admin_only|disabled</code>, <code>sso_session_ttl</code></td></tr>
    <tr><td><code>secrets rotate</code></td><td class="wrap">re-seals the secrets with a new <code>LUMI_SECRET_KEY</code></td></tr>
    <tr><td><code>audit [--limit] [--user] [--vault]</code></td><td class="wrap">audit</td></tr>
    <tr><td><code>migrate up|down N|status</code></td><td class="wrap">migrations</td></tr>
  </tbody>
</table></div>
<p>The CLI only needs the database and <code>LUMI_ROOT</code> (the same environment as the server). Destructive commands ask you to type the target's name, or <code>--yes</code> outside a terminal.</p>
