<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Producción y respaldos</h1>
<p class="lede">El monorepo trae un compose de producción (<code>deploy/compose.prod.yaml</code>) que no publica ningún puerto en el host: cada servicio público entra en tu red Tailscale por un sidecar propio, con HTTPS en el 443.</p>

<Figure caption="Web, API y panel, cada uno detrás de un sidecar; Postgres solo en la red interna.">
  <Deploy />
</Figure>

<h2>Servicios</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Servicio</th><th>Rol</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, scram-sha-256, solo lectura en el contenedor, red interna</td></tr>
    <tr><td><code>migrate</code></td><td class="wrap">ejecuta las migraciones una vez antes del servidor (<code>LUMI_AUTO_MIGRATE=false</code> en producción)</td></tr>
    <tr><td><code>vaults-init</code></td><td class="wrap">ajusta dueño y permisos del volumen de los libros</td></tr>
    <tr><td><code>server</code> + <code>ts-api</code></td><td class="wrap">API en el loopback con <code>LUMI_REQUIRE_TLS=true</code>; API de admin en <code>:8081</code></td></tr>
    <tr><td><code>web</code> + <code>ts-web</code></td><td class="wrap">nginx con la web, construida apuntando al host https de la API</td></tr>
    <tr><td><code>admin</code> + <code>ts-admin</code></td><td class="wrap">panel de admin (SvelteKit) que habla con la API de admin</td></tr>
    <tr><td><code>backup</code></td><td class="wrap">bajo demanda (perfil <code>ops</code>)</td></tr>
    <tr><td><code>vigia</code></td><td class="wrap">el vigilante: revisa que cada servicio siga en la red de su sidecar y lo reconecta si hace falta, por ejemplo después de reiniciar la máquina</td></tr>
  </tbody>
</table></div>
<p>Servidor, web y panel corren con sistema de archivos de solo lectura, <code>cap_drop: ALL</code> y <code>no-new-privileges</code>.</p>

<h2>Tailscale</h2>
<ul>
  <li>Cada servicio usa <code>network_mode: service:&lt;sidecar&gt;</code>: comparte la red con un contenedor de Tailscale que entra en la tailnet como un nodo propio.</li>
  <li>El sidecar corre con <code>TS_USERSPACE=true</code> y un <code>serve.json</code> que hace de proxy de <code>https://&lt;nodo&gt;:443</code> al puerto local del servicio. Funnel queda desactivado.</li>
  <li>Necesita HTTPS y MagicDNS activados en la tailnet y un cliente OAuth con alcance de auth keys y la etiqueta. El primer acceso a cada nodo tarda unos 20–30 s mientras sale el certificado.</li>
</ul>
<div class="callout warning"><span class="t">El loopback no aísla en el modo userspace</span>Con <code>TS_USERSPACE=true</code>, el sidecar entrega cualquier conexión de la tailnet, en cualquier puerto, al <code>127.0.0.1</code> del contenedor. Los puertos 8081 y 3000 quedan alcanzables por HTTP desde la tailnet, a menos que la ACL limite la etiqueta al 443. Restríngelo en la ACL.</div>

<h2>Arrancar</h2>
<pre>export TAILNET_DOMAIN=… LUMI_DB_PASSWORD=… TS_OAUTH_SECRET=…
docker compose -f deploy/compose.prod.yaml build
docker compose -f deploy/compose.prod.yaml up -d
curl https://&lt;api&gt;/healthz      <span class="c"># &#123;"status":"ok"&#125;</span>
curl https://&lt;api&gt;/readyz       <span class="c"># también prueba la base de datos</span></pre>

<h2>Respaldos</h2>
<pre>docker compose -f deploy/compose.prod.yaml run --rm backup</pre>
<p>Guarda un <code>pg_dump -Fc</code> de la base de datos y un <code>tar.gz</code> de los libros en <code>/backups</code>, y conserva los 7 más recientes de cada uno. Los libros entran porque el markdown en el disco es la fuente de verdad.</p>
<div class="callout warning"><span class="t">Guarda la clave aparte</span>Un respaldo completo tiene tres partes: la base, los libros y la <code>LUMI_SECRET_KEY</code>. El comando de arriba no copia la clave. Sin ella, los secretos de los proveedores y el segundo factor no se abren después de restaurar. Guárdala en otro lugar, nunca junto al dump.</div>

<h3>Restaurar</h3>
<pre>docker compose -f deploy/compose.prod.yaml stop vigia server
docker compose -f deploy/compose.prod.yaml --profile ops run --rm --entrypoint sh backup -c \
  'pg_restore -h postgres -U lumi -d lumi --clean --if-exists /backups/db-&lt;fecha&gt;.dump'
docker run --rm -v lumi-prod_vaults:/vaults -v lumi-prod_backups:/backups:ro alpine \
  sh -c 'tar -C /vaults -xzf /backups/vaults-&lt;fecha&gt;.tar.gz'
<span class="c"># después vuelve a arrancar</span></pre>
<p>Las migraciones nunca se revierten solas. Para comprobar: <code>lumi-server migrate status</code>.</p>
<p>Ensaya la restauración de vez en cuando. Antes de actualizar, haz un respaldo: para volver a una versión anterior, es lo que restauras.</p>
