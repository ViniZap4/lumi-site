<script lang="ts">
  const groups: [string, [string, string, string][]][] = [
    ['Esenciales', [
      ['LUMI_DATABASE_URL', '— (obligatoria)', 'URL de Postgres'],
      ['LUMI_ROOT', '— (la imagen usa /vaults)', 'carpeta raíz de los libros'],
      ['LUMI_PORT', '8080', 'puerto de la API pública'],
      ['LUMI_BIND_ADDR', '0.0.0.0', 'dirección de escucha'],
      ['LUMI_REQUIRE_TLS', 'true', 'se niega a arrancar fuera del loopback sin TLS delante; usa false solo si el TLS termina antes (el Compose local usa false)'],
      ['LUMI_ALLOWED_ORIGINS', 'vacío', 'orígenes CORS (CSV); también valen para el WebSocket'],
      ['LUMI_PUBLIC_BASE_URL', 'vacío', 'identidad en la federación y base de los enlaces de invitación'],
      ['LUMI_SERVER_NAME', 'host de la URL pública', 'nombre que se muestra'],
      ['LUMI_WEB_BASE_URL', 'la primera de LUMI_ALLOWED_ORIGINS', 'dirección del cliente web, que usa la página que aprueba el inicio de sesión de la terminal'],
    ]],
    ['Cuentas y privacidad', [
      ['LUMI_REGISTRATION', 'invite-only', 'valor inicial del registro (invite-only u open); vale lo que se elija en el panel'],
      ['LUMI_ADMIN_USERNAME / _PASSWORD', 'vacío', 'admin del primer arranque; las dos juntas, después quítalas'],
      ['LUMI_AUDIT_RETENTION_DAYS', '90', 'retención de la auditoría (LGPD), mínimo 1; con organización, vale su propio ajuste'],
      ['LUMI_TOS_VERSION / LUMI_PRIVACY_VERSION', 'vacío', 'con las dos, el registro guarda el consentimiento'],
    ]],
    ['Base de datos y límites', [
      ['LUMI_AUTO_MIGRATE', 'false', 'aplica migraciones al arrancar (el Compose local usa true)'],
      ['LUMI_MIGRATIONS_DIR', 'migrations (imagen: /migrations)', 'dónde están las migraciones'],
      ['LUMI_WS_MAX_USER_CONNECTIONS', '32', 'WebSockets por persona'],
      ['LUMI_MAX_FILE_MB', '25', 'tamaño máximo de un adjunto (1–1024)'],
      ['LUMI_FAVICON_CACHE_DIR', '<LUMI_ROOT>/.cache/favicons', 'caché de los íconos de sitios, que busca el servidor'],
    ]],
    ['Admin', [
      ['LUMI_ADMIN_ADDR', 'vacío = desactivado', 'host:puerto de la API de admin; distinto del público'],
      ['LUMI_ADMIN_TRUSTED_PROXIES', 'vacío', 'IPs/CIDRs cuyo X-Forwarded-For vale, solo en el admin'],
    ]],
    ['Organizaciones, SSO y MFA (opcional)', [
      ['LUMI_SECRET_KEY / _FILE', 'vacío', 'base64 de 32 bytes; sella las semillas TOTP y los secretos de los proveedores; sin ella se rechaza el registro de TOTP'],
      ['LUMI_SECRET_KEY_PREVIOUS', 'vacío', 'la clave antigua durante una rotación (lumi-server secrets rotate)'],
      ['LUMI_MFA_POLICY', 'optional con organización, off sin ella', 'off, optional, required o required_for_admins'],
      ['LUMI_AUDIT_PRUNE', 'desactivado', 'on borra cada noche la auditoría más antigua que la retención; si no, no se borra nada'],
      ['LUMI_TRUSTED_PROXIES', 'vacío', 'IPs/CIDRs cuyo X-Forwarded-For da la dirección del cliente para SSO, el inicio por dispositivo y los límites de frecuencia'],
      ['LUMI_SSO_ALLOWED_CIDRS', 'vacío', 'redes privadas a las que el servidor puede llegar para un proveedor de identidad propio'],
      ['LUMI_DEVICE_VERIFICATION_URI', 'vacío', 'página que aprueba el inicio de sesión de la terminal, si no es la predeterminada'],
      ['LUMI_TOKEN_EXCHANGE', 'off', 'on activa el intercambio de token para backends de confianza; necesita LUMI_PUBLIC_BASE_URL'],
    ]],
    ['Federación, espejos y publicación', [
      ['LUMI_FEDERATION_OPERATORS', '= LUMI_ADMIN_USERNAME', 'quién puede unirse a libros de otros servidores (CSV)'],
      ['LUMI_FEDERATION_ALLOW_HTTP', 'false', 'solo para dev: pares en http'],
      ['LUMI_FEDERATION_ALLOWED_CIDRS', 'vacío', 'solo para dev: pares en red privada'],
      ['LUMI_MIRROR_ERASURE_SLA', '24h', 'plazo para que los borrados lleguen al espejo'],
      ['LUMI_PUBLISH_ENABLED', 'false', 'sirve libros publicados en /p/<slug> y /api/public/…'],
      ['LUMI_PUBLISH_TRUSTED_PROXIES', 'vacío', 'IP/CIDR cuyo X-Forwarded-For vale en el lector público'],
      ['LUMI_FEDERATION_FILE_MBPS', '32', 'velocidad máxima de los adjuntos entre servidores, en MiB/s'],
      ['LUMI_FEDERATION_FILE_QUOTA_MB', '10240', 'espacio para adjuntos por vínculo, en MiB; 0 no acepta ningún adjunto'],
      ['LUMI_FILE_SCAN_CMD', 'vacío', 'ruta absoluta de un ejecutable que examina cada adjunto recibido de otro servidor; con un valor inválido, el servidor no arranca'],
    ]],
    ['Webhooks y eventos (opcional)', [
      ['LUMI_WEBHOOKS_ENABLED', 'false', 'activa los webhooks; necesita LUMI_SECRET_KEY'],
      ['LUMI_WEBHOOK_ALLOW', 'vacío', 'dominios o redes privadas que pueden recibir webhooks; sin esto, solo direcciones públicas'],
      ['LUMI_WEBHOOK_WORKERS', '8', 'entregas al mismo tiempo (1–64)'],
      ['LUMI_EVENTS_RETENTION', '30d', 'por cuánto tiempo se guardan los eventos (7d–90d)'],
      ['LUMI_EVENTS_CONTENT_COALESCE', '30s', 'junta ediciones seguidas de la misma nota en un evento (10s–5m)'],
    ]],
    ['Observabilidad', [
      ['LUMI_LOG_FORMAT', 'json', 'json o console'],
      ['LUMI_LOG_LEVEL', 'info', 'debug, info, warn, error'],
      ['LUMI_METRICS_ADDR', 'vacío = desactivado', 'listener Prometheus /metrics; déjalo en el loopback'],
      ['LUMI_METRICS_VAULT_LABELS', 'false', 'etiqueta por libro en las métricas'],
    ]],
  ];
</script>

<h1 id="doc-title" tabindex="-1">Variables de entorno</h1>
<p class="lede">Las lee <code>lumi-server</code> al arrancar (también desde un <code>.env</code> en el directorio). Los valores por defecto de abajo son los del código; el Compose local cambia algunos.</p>

<div class="callout"><span class="t">Con Docker Compose</span>El contenedor recibe solo las variables listadas en <code>environment:</code> del servicio <code>server</code>. Poner otra en el <code>.env</code> no alcanza: agrégala también a esa lista. El <code>docker-compose.yml</code> del monorepo no trae, por ejemplo, la <code>LUMI_SECRET_KEY</code>: <code>LUMI_SECRET_KEY: $&#123;LUMI_SECRET_KEY:-&#125;</code>.</div>

{#each groups as [title, rows] (title)}
  <h2>{title}</h2>
  <div class="tablewrap"><table>
    <thead><tr><th>Variable</th><th>Por defecto</th><th>Qué hace</th></tr></thead>
    <tbody>
      {#each rows as [k, d, w] (k)}
        <tr><td><code>{k}</code></td><td class="wrap">{d}</td><td class="wrap">{w}</td></tr>
      {/each}
    </tbody>
  </table></div>
{/each}

<h2>Del Compose y del build</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Variable</th><th>Por defecto</th><th>Qué hace</th></tr></thead>
  <tbody>
    <tr><td><code>POSTGRES_USER / _PASSWORD / _DB</code></td><td>lumi</td><td class="wrap">credenciales del Postgres incluido</td></tr>
    <tr><td><code>WEB_PORT</code></td><td>3000</td><td class="wrap">puerto de la web en el host</td></tr>
    <tr><td><code>VAULTS_PATH</code></td><td>./vaults</td><td class="wrap">carpeta del host montada en /vaults</td></tr>
    <tr><td><code>LUMI_SERVER_URL</code></td><td class="wrap">http://localhost:8080</td><td class="wrap">se convierte en <code>VITE_LUMI_SERVER_URL</code> en el build de la web; con https, el WebSocket pasa a wss</td></tr>
    <tr><td><code>LUMI_SERVER_LOCKED</code></td><td>false</td><td class="wrap">se vuelve <code>VITE_LUMI_SERVER_LOCKED</code>: <a href="/es/docs/servidor">fija ese servidor</a> en la web</td></tr>
  </tbody>
</table></div>

<h3>Panel de admin</h3>
<p><code>LUMI_ADMIN_API_URL</code> (obligatoria), el build arg <code>LUMI_ADMIN_ORIGIN</code>, y <code>HOST</code>/<code>PORT</code> (0.0.0.0:3000). Detrás de un proxy: <code>ADDRESS_HEADER=x-forwarded-for</code> y <code>XFF_DEPTH=1</code>.</p>
