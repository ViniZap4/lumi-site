<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Production and backups</h1>
<p class="lede">The monorepo ships a production compose file (<code>deploy/compose.prod.yaml</code>) that publishes no port on the host: each public service joins your Tailscale network through its own sidecar, with HTTPS on 443.</p>

<Figure caption="Web, API and panel each sit behind a sidecar; Postgres stays on the internal network.">
  <Deploy />
</Figure>

<h2>Services</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Service</th><th>Role</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, scram-sha-256, read-only container, internal network</td></tr>
    <tr><td><code>migrate</code></td><td class="wrap">runs the migrations once before the server (<code>LUMI_AUTO_MIGRATE=false</code> in production)</td></tr>
    <tr><td><code>vaults-init</code></td><td class="wrap">fixes owner and permissions on the books volume</td></tr>
    <tr><td><code>server</code> + <code>ts-api</code></td><td class="wrap">API on loopback with <code>LUMI_REQUIRE_TLS=true</code>; admin API on <code>:8081</code></td></tr>
    <tr><td><code>web</code> + <code>ts-web</code></td><td class="wrap">nginx serving the web app, built against the API's https host</td></tr>
    <tr><td><code>admin</code> + <code>ts-admin</code></td><td class="wrap">admin panel (SvelteKit) talking to the admin API</td></tr>
    <tr><td><code>backup</code></td><td class="wrap">on demand (<code>ops</code> profile)</td></tr>
    <tr><td><code>vigia</code></td><td class="wrap">the watcher: checks that each service is still on its sidecar’s network and reconnects it if needed, for example after the machine restarts</td></tr>
  </tbody>
</table></div>
<p>Server, web and panel run with a read-only filesystem, <code>cap_drop: ALL</code> and <code>no-new-privileges</code>.</p>

<h2>Tailscale</h2>
<ul>
  <li>Each service uses <code>network_mode: service:&lt;sidecar&gt;</code>: it shares the network of a Tailscale container that joins the tailnet as its own node.</li>
  <li>The sidecar runs with <code>TS_USERSPACE=true</code> and a <code>serve.json</code> that proxies <code>https://&lt;node&gt;:443</code> to the service's local port. Funnel stays off.</li>
  <li>It needs HTTPS and MagicDNS turned on in the tailnet and an OAuth client with the auth keys scope and the tag. The first visit to each node takes about 20–30 s while the certificate is issued.</li>
</ul>
<div class="callout warning"><span class="t">Loopback does not isolate in userspace mode</span>With <code>TS_USERSPACE=true</code>, the sidecar hands any tailnet connection, on any port, to the container's <code>127.0.0.1</code>. Ports 8081 and 3000 are reachable over HTTP from the tailnet unless the ACL limits the tag to 443. Restrict it in the ACL.</div>

<h2>Starting it</h2>
<pre>export TAILNET_DOMAIN=… LUMI_DB_PASSWORD=… TS_OAUTH_SECRET=…
docker compose -f deploy/compose.prod.yaml build
docker compose -f deploy/compose.prod.yaml up -d
curl https://&lt;api&gt;/healthz      <span class="c"># &#123;"status":"ok"&#125;</span>
curl https://&lt;api&gt;/readyz       <span class="c"># also checks the database</span></pre>

<h2>Backups</h2>
<pre>docker compose -f deploy/compose.prod.yaml run --rm backup</pre>
<p>Writes a <code>pg_dump -Fc</code> of the database and a <code>tar.gz</code> of the books to <code>/backups</code>, keeping the 7 newest of each. The books are included because the markdown on disk is the source of truth.</p>
<div class="callout warning"><span class="t">Keep the key apart</span>A complete backup has three parts: the database, the books and <code>LUMI_SECRET_KEY</code>. The command above does not copy the key. Without it, provider secrets and second factors cannot be opened after a restore. Keep it somewhere else, never next to the dump.</div>

<h3>Restore</h3>
<pre>docker compose -f deploy/compose.prod.yaml stop vigia server
docker compose -f deploy/compose.prod.yaml --profile ops run --rm --entrypoint sh backup -c \
  'pg_restore -h postgres -U lumi -d lumi --clean --if-exists /backups/db-&lt;date&gt;.dump'
docker run --rm -v lumi-prod_vaults:/vaults -v lumi-prod_backups:/backups:ro alpine \
  sh -c 'tar -C /vaults -xzf /backups/vaults-&lt;date&gt;.tar.gz'
<span class="c"># then start it again</span></pre>
<p>Migrations are never rolled back on their own. To check: <code>lumi-server migrate status</code>.</p>
<p>Rehearse the restore from time to time. Before an update, take a backup: to go back a version, that is what you restore.</p>
