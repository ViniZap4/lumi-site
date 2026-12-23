<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Panel y CLI de admin</h1>
<p class="lede">La administración del servidor queda fuera de la API pública: una API propia en <code>/admin/v1</code>, en un listener aparte, un panel web que habla con ella, y la CLI del propio binario.</p>

<h2>API de admin</h2>
<ul>
  <li>Se activa con <code>LUMI_ADMIN_ADDR</code> (ej.: <code>127.0.0.1:8081</code>). No tiene TLS propio: déjala en el loopback o detrás de un proxy.</li>
  <li>Autentica con <code>Bearer lpa_…</code> (token) o <code>Bearer lps_…</code> (sesión de admin).</li>
  <li>Los tokens <code>lpa_</code> solo nacen en la CLI y se muestran una vez; la base de datos guarda solo el SHA-256. Validez por defecto 30 días, como máximo 1 año.</li>
</ul>
<pre>lumi-server token create panel --ttl 30d
<span class="c"># en Docker:</span>
docker compose exec server /lumi-server token create panel</pre>

<p>El contrato de la API está en <a href="https://github.com/ViniZap4/lumi-server/blob/main/docs/openapi/admin-v1.yaml" rel="noopener"><code>admin-v1.yaml</code></a> (OpenAPI). Dentro de la v1 solo gana campos y rutas.</p>

<h2>Login de admin con contraseña</h2>
<p>Las personas con la marca <code>server_admin</code> entran al panel con usuario y contraseña (el admin del primer arranque ya la tiene). La sesión <code>lps_</code> dura 12 h, sin renovación, con las mismas reglas de bloqueo del login normal: 10 contraseñas incorrectas bloquean la cuenta.</p>
<pre>lumi-server admin grant ana
lumi-server admin revoke ana     <span class="c"># no deja quitar al último admin</span>
lumi-server admin list</pre>

<h2>Panel</h2>
<ul>
  <li>SvelteKit en modo BFF: la credencial queda solo en el proceso del panel; el navegador recibe una cookie <code>__Host-lumi_admin</code> (HttpOnly, SameSite=Strict, hasta 12 h). Reiniciar el panel cierra la sesión de todos.</li>
  <li>CSP con nonce y verificación de Origin en todo cambio.</li>
  <li>Seis áreas: resumen, personas, libros, organización, acceso y servidor. Las páginas de cada área son pestañas, y una lista abre los detalles al lado. En el celular, las tablas se pliegan en fichas.</li>
  <li>La auditoría cuenta cada evento en una frase y exporta CSV.</li>
</ul>
<KeyTable rows={[
  ['g + letra', 'ir a una página'],
  ['[ / ]', 'pestaña anterior / siguiente'],
  ['h / l', 'menú / contenido'],
  ['b', 'abrir o plegar el menú'],
  ['/', 'buscar'],
  ['f', 'pistas'],
  ['a / m', 'agregar / más acciones'],
  ['x', 'exportar CSV', 'en la auditoría'],
]} />

<h3>Registro abierto o cerrado</h3>
<p>En <strong>Sign-in → Policies</strong> (acceso → políticas), elige quién puede crear una cuenta: cualquier persona con la dirección, o solo con invitación. Vale al instante, sin reiniciar, y tiene prioridad sobre la variable <code>LUMI_REGISTRATION</code>. Abrirlo pide tu contraseña otra vez. Cerrarlo no impide las invitaciones, las cuentas creadas por el admin ni a quien entra con un proveedor. Con el registro cerrado, la web y la Mac ocultan “Create account”.</p>
<pre>lumi-server policy set registration invite-only</pre>

<h3>Qué más se puede hacer</h3>
<ul>
  <li>Ver y cambiar las personas de cada libro y su rol.</li>
  <li>Registrar <a href="/es/docs/empresas">proveedores de identidad</a> y responder solicitudes de acceso.</li>
  <li>Ver y detener <a href="/es/docs/webhooks">webhooks</a>, federaciones y servidores de confianza.</li>
</ul>

<h2>CLI</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Comando</th><th>Hace</th></tr></thead>
  <tbody>
    <tr><td><code>status [--json]</code></td><td class="wrap">estado del servidor</td></tr>
    <tr><td><code>token create|list|revoke</code></td><td class="wrap">tokens <code>lpa_</code></td></tr>
    <tr><td><code>user list|show|create|password</code></td><td class="wrap">usuarios</td></tr>
    <tr><td><code>user disable|enable|unlock</code></td><td class="wrap">deshabilitar, habilitar, desbloquear</td></tr>
    <tr><td><code>user delete &lt;u&gt;</code></td><td class="wrap">borrado (LGPD); <code>--delete-owned-vaults</code> se lleva los libros</td></tr>
    <tr><td><code>user mfa-reset &lt;u&gt;</code></td><td class="wrap">quita todos los segundos factores (emergencia) y cierra las sesiones de la persona</td></tr>
    <tr><td><code>session list|revoke</code></td><td class="wrap">sesiones</td></tr>
    <tr><td><code>vault list|show|delete</code></td><td class="wrap">libros</td></tr>
    <tr><td><code>federation list|status|pause|resume|revoke</code></td><td class="wrap">enlaces de federación</td></tr>
    <tr><td><code>mirror list|status|resync|pause|resume</code></td><td class="wrap">espejos; <code>mirror promote &lt;libro&gt; --confirm</code></td></tr>
    <tr><td><code>publish enable|disable|list</code></td><td class="wrap">publicación (necesita <code>LUMI_PUBLISH_ENABLED=true</code>)</td></tr>
    <tr><td><code>org create|show</code></td><td class="wrap">la organización (<a href="/es/docs/empresas">Organizaciones y acceso</a>)</td></tr>
    <tr><td><code>policy show|set</code></td><td class="wrap"><code>registration open|invite-only</code>, <code>password_login enabled|admin_only|disabled</code>, <code>sso_session_ttl</code></td></tr>
    <tr><td><code>secrets rotate</code></td><td class="wrap">vuelve a sellar los secretos con una nueva <code>LUMI_SECRET_KEY</code></td></tr>
    <tr><td><code>audit [--limit] [--user] [--vault]</code></td><td class="wrap">auditoría</td></tr>
    <tr><td><code>migrate up|down N|status</code></td><td class="wrap">migraciones</td></tr>
  </tbody>
</table></div>
<p>La CLI solo necesita la base de datos y <code>LUMI_ROOT</code> (el mismo entorno del servidor). Los comandos destructivos te piden escribir el nombre del objetivo, o <code>--yes</code> fuera de una terminal.</p>
