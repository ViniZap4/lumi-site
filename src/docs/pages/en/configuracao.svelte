<script lang="ts">
  const groups: [string, [string, string, string][]][] = [
    ['Essentials', [
      ['LUMI_DATABASE_URL', '— (required)', 'Postgres URL'],
      ['LUMI_ROOT', '— (the image uses /vaults)', 'root folder for books'],
      ['LUMI_PORT', '8080', 'public API port'],
      ['LUMI_BIND_ADDR', '0.0.0.0', 'listen address'],
      ['LUMI_REQUIRE_TLS', 'true', 'refuses to start off loopback without TLS in front; use false only if TLS terminates earlier (the local Compose uses false)'],
      ['LUMI_ALLOWED_ORIGINS', 'empty', 'CORS origins (CSV); they also apply to the WebSocket'],
      ['LUMI_PUBLIC_BASE_URL', 'empty', 'federation identity and base for invite links'],
      ['LUMI_SERVER_NAME', 'host of the public URL', 'display name'],
    ]],
    ['Accounts and privacy', [
      ['LUMI_REGISTRATION', 'invite-only', 'invite-only or open'],
      ['LUMI_ADMIN_USERNAME / _PASSWORD', 'empty', 'first-boot admin; set both, then remove them'],
      ['LUMI_AUDIT_RETENTION_DAYS', '90', 'audit retention (LGPD), minimum 1; with an organization, its own setting wins'],
      ['LUMI_TOS_VERSION / LUMI_PRIVACY_VERSION', 'empty', 'with both set, sign-up records consent'],
    ]],
    ['Database and limits', [
      ['LUMI_AUTO_MIGRATE', 'false', 'applies migrations on start (the local Compose uses true)'],
      ['LUMI_MIGRATIONS_DIR', 'migrations (image: /migrations)', 'where the migrations live'],
      ['LUMI_WS_MAX_USER_CONNECTIONS', '32', 'WebSockets per person'],
      ['LUMI_MAX_FILE_MB', '25', 'maximum attachment size (1–1024)'],
      ['LUMI_FAVICON_CACHE_DIR', '<LUMI_ROOT>/.cache/favicons', 'cache for site icons, fetched by the server'],
    ]],
    ['Admin', [
      ['LUMI_ADMIN_ADDR', 'empty = off', 'host:port of the admin API; different from the public one'],
      ['LUMI_ADMIN_TRUSTED_PROXIES', 'empty', 'IPs/CIDRs whose X-Forwarded-For is trusted, admin only'],
    ]],
    ['Organizations, SSO and MFA (optional)', [
      ['LUMI_SECRET_KEY / _FILE', 'empty', 'base64 of 32 bytes; seals TOTP seeds and provider secrets; without it TOTP enrolment is refused'],
      ['LUMI_SECRET_KEY_PREVIOUS', 'empty', 'the old key during a rotation (lumi-server secrets rotate)'],
      ['LUMI_MFA_POLICY', 'optional with an organization, off without', 'off, optional, required or required_for_admins'],
      ['LUMI_AUDIT_PRUNE', 'off', 'on deletes audit rows past the retention, nightly; otherwise nothing is deleted'],
      ['LUMI_TRUSTED_PROXIES', 'empty', 'IPs/CIDRs whose X-Forwarded-For gives the client address for SSO, the device flow and rate limits'],
      ['LUMI_SSO_ALLOWED_CIDRS', 'empty', 'private networks the server may reach for a self-hosted identity provider'],
    ]],
    ['Federation, mirrors and publishing', [
      ['LUMI_FEDERATION_OPERATORS', '= LUMI_ADMIN_USERNAME', 'who can join books from other servers (CSV)'],
      ['LUMI_FEDERATION_ALLOW_HTTP', 'false', 'dev only: peers over http'],
      ['LUMI_FEDERATION_ALLOWED_CIDRS', 'empty', 'dev only: peers on a private network'],
      ['LUMI_MIRROR_ERASURE_SLA', '24h', 'deadline for deletions to reach the mirror'],
      ['LUMI_PUBLISH_ENABLED', 'false', 'serves published books at /p/<slug> and /api/public/…'],
    ]],
    ['Observability', [
      ['LUMI_LOG_FORMAT', 'json', 'json or console'],
      ['LUMI_LOG_LEVEL', 'info', 'debug, info, warn, error'],
      ['LUMI_METRICS_ADDR', 'empty = off', 'Prometheus /metrics listener; keep it on loopback'],
      ['LUMI_METRICS_VAULT_LABELS', 'false', 'per-book label on metrics'],
    ]],
  ];
</script>

<h1 id="doc-title" tabindex="-1">Environment variables</h1>
<p class="lede">Read by <code>lumi-server</code> on start (also from a <code>.env</code> in the directory). The defaults below are the code's; the local Compose changes a few.</p>

{#each groups as [title, rows] (title)}
  <h2>{title}</h2>
  <div class="tablewrap"><table>
    <thead><tr><th>Variable</th><th>Default</th><th>What it does</th></tr></thead>
    <tbody>
      {#each rows as [k, d, w] (k)}
        <tr><td><code>{k}</code></td><td class="wrap">{d}</td><td class="wrap">{w}</td></tr>
      {/each}
    </tbody>
  </table></div>
{/each}

<h2>From Compose and the build</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Variable</th><th>Default</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>POSTGRES_USER / _PASSWORD / _DB</code></td><td>lumi</td><td class="wrap">credentials for the bundled Postgres</td></tr>
    <tr><td><code>WEB_PORT</code></td><td>3000</td><td class="wrap">web port on the host</td></tr>
    <tr><td><code>VAULTS_PATH</code></td><td>./vaults</td><td class="wrap">host folder mounted at /vaults</td></tr>
    <tr><td><code>LUMI_SERVER_URL</code></td><td class="wrap">http://localhost:8080</td><td class="wrap">becomes <code>VITE_LUMI_SERVER_URL</code> in the web build; with https, the WebSocket becomes wss</td></tr>
  </tbody>
</table></div>
<h3>Admin panel</h3>
<p><code>LUMI_ADMIN_API_URL</code> (required), the build arg <code>LUMI_ADMIN_ORIGIN</code>, and <code>HOST</code>/<code>PORT</code> (0.0.0.0:3000). Behind a proxy: <code>ADDRESS_HEADER=x-forwarded-for</code> and <code>XFF_DEPTH=1</code>.</p>
