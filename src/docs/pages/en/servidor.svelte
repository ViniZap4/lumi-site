<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Host the server</h1>
<p class="lede">A lumi server is a Go binary with Postgres next to it and a folder of markdown books. The shortest path is the monorepo's Docker Compose.</p>

<h2>In five minutes (local)</h2>
<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
cd lumi
cp .env.example .env        <span class="c"># change POSTGRES_PASSWORD and LUMI_ADMIN_*</span>
docker compose up -d
<span class="c"># web:  http://localhost:3000</span>
<span class="c"># API:  http://localhost:8080</span></pre>
<p><code>--recurse-submodules</code> is required: the server builds yrs (the CRDT, in Rust) from a submodule.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Service</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, volume <code>lumi-pg</code>, no published port.</td></tr>
    <tr><td><code>server</code></td><td class="wrap">lumi-server on port <code>LUMI_PORT</code> (8080); mounts <code>VAULTS_PATH</code> (<code>./vaults</code>) at <code>/vaults</code>; applies migrations on start.</td></tr>
    <tr><td><code>web</code></td><td class="wrap">nginx with the web client on port <code>WEB_PORT</code> (3000).</td></tr>
  </tbody>
</table></div>
<div class="callout warning"><span class="t">The API URL is baked into the web build</span><code>VITE_LUMI_SERVER_URL</code> is fixed when the web image is built. Changed <code>LUMI_SERVER_URL</code>? Run <code>docker compose build web</code>.</div>

<h2>First access</h2>
<ol>
  <li>With <code>LUMI_ADMIN_USERNAME</code> and <code>LUMI_ADMIN_PASSWORD</code> set and the users table empty, the server creates an administrator account. This happens only once.</li>
  <li>Sign in with that account and create a book.</li>
  <li>Remove both variables from the environment and start it again.</li>
  <li>Everyone else joins through an <strong>invite link</strong> (the default). To open or close sign-up later, use the <a href="/en/docs/admin">panel</a>. The link uses <code>LUMI_PUBLIC_BASE_URL</code>.</li>
</ol>
<p>Usernames are 3 to 32 characters of <code>[a-z0-9_-]</code>; passwords are 8 to 72 bytes and can't be digits only.</p>

<h2>Fixing the address on the web</h2>
<p>If your web client serves a single server, build it with <code>LUMI_SERVER_LOCKED=true</code>. People never see or type an address: they only sign in. Several accounts on that server are fine, and links to other servers open nothing. It is off by default.</p>
<pre>LUMI_SERVER_URL=https://lumi-api.example LUMI_SERVER_LOCKED=true docker compose build web</pre>
<p>The build fails if the URL is missing, invalid or points to localhost.</p>

<h2>In production</h2>
<Figure caption="The production compose: no ports on the host; each public service behind a Tailscale sidecar.">
  <Deploy />
</Figure>
<p>The monorepo's <code>deploy/compose.prod.yaml</code> is the template: Postgres on an internal network, migrations in a run-once service, read-only containers with no capabilities, and the web, API and admin panel each behind a Tailscale sidecar with HTTPS on 443. See <a href="/en/docs/producao">Production and backups</a>.</p>

<h2>For an organization</h2>
<p>Groups, SSO, a second factor and restricted folders are optional and need a few more settings (<code>LUMI_SECRET_KEY</code>, <code>lumi-server org create</code>, the provider callback). With Compose, <a href="/en/docs/configuracao">add each variable to the <code>server</code> service</a>. The step by step, in Portuguese, is <a href="https://github.com/ViniZap4/lumi/blob/main/deploy/ORGANIZACAO.md" rel="noopener"><code>deploy/ORGANIZACAO.md</code></a>. See also <a href="/en/docs/empresas">Organizations and access</a>.</p>

<h2>Without Docker</h2>
<pre>cd server
make libyrs                 <span class="c"># builds yrs (needs Rust)</span>
docker compose up -d postgres
make migrate && make run    <span class="c"># http://localhost:8080</span></pre>
<p>Requirements: Go 1.26 and stable Rust. Health: <code>GET /healthz</code> and <code>GET /readyz</code> (the latter also checks the database).</p>
