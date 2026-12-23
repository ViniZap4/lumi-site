<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Alojar el servidor</h1>
<p class="lede">Un servidor lumi es un binario Go con Postgres al lado y una carpeta de libros en markdown. El camino más corto es el Docker Compose del monorepo.</p>

<h2>En cinco minutos (local)</h2>
<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
cd lumi
cp .env.example .env        <span class="c"># cambia POSTGRES_PASSWORD y LUMI_ADMIN_*</span>
docker compose up -d
<span class="c"># web:  http://localhost:3000</span>
<span class="c"># API:  http://localhost:8080</span></pre>
<p>El <code>--recurse-submodules</code> es obligatorio: el servidor compila yrs (el CRDT en Rust) a partir de un submódulo.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Servicio</th><th>Qué es</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, volumen <code>lumi-pg</code>, sin puerto publicado.</td></tr>
    <tr><td><code>server</code></td><td class="wrap">lumi-server en el puerto <code>LUMI_PORT</code> (8080); monta <code>VAULTS_PATH</code> (<code>./vaults</code>) en <code>/vaults</code>; aplica las migraciones al arrancar.</td></tr>
    <tr><td><code>web</code></td><td class="wrap">nginx con el cliente web en el puerto <code>WEB_PORT</code> (3000).</td></tr>
  </tbody>
</table></div>
<div class="callout warning"><span class="t">La URL de la API entra en el build de la web</span><code>VITE_LUMI_SERVER_URL</code> se fija cuando se construye la imagen de la web. ¿Cambiaste <code>LUMI_SERVER_URL</code>? Ejecuta <code>docker compose build web</code>.</div>

<h2>Primer acceso</h2>
<ol>
  <li>Con <code>LUMI_ADMIN_USERNAME</code> y <code>LUMI_ADMIN_PASSWORD</code> definidos y la tabla de usuarios vacía, el servidor crea una cuenta de administrador. Esto ocurre una sola vez.</li>
  <li>Inicia sesión con esa cuenta y crea un libro.</li>
  <li>Quita las dos variables del entorno y vuelve a levantarlo.</li>
  <li>Los demás entran con un <strong>enlace de invitación</strong> (el valor por defecto). Para abrir o cerrar el registro después, usa el <a href="/es/docs/admin">panel</a>. El enlace usa <code>LUMI_PUBLIC_BASE_URL</code>.</li>
</ol>
<p>Los nombres de usuario tienen de 3 a 32 caracteres <code>[a-z0-9_-]</code>; las contraseñas, de 8 a 72 bytes, y no pueden ser solo números.</p>

<h2>Fijar la dirección en la web</h2>
<p>Si tu web sirve a un solo servidor, constrúyela con <code>LUMI_SERVER_LOCKED=true</code>. Las personas no ven ni escriben ninguna dirección: solo entran con su cuenta. Se pueden tener varias cuentas en ese servidor, y los enlaces a otros servidores no abren nada. Viene desactivado.</p>
<pre>LUMI_SERVER_URL=https://lumi-api.example LUMI_SERVER_LOCKED=true docker compose build web</pre>
<p>El build falla si la URL falta, no es válida o apunta a localhost.</p>

<h2>En producción</h2>
<Figure caption="El compose de producción: ningún puerto en el host; cada servicio público detrás de un sidecar de Tailscale.">
  <Deploy />
</Figure>
<p>El <code>deploy/compose.prod.yaml</code> del monorepo es el modelo: Postgres en una red interna, migraciones en un servicio que corre una sola vez, contenedores de solo lectura sin capabilities, y la web, la API y el panel de administración, cada uno detrás de un sidecar de Tailscale con HTTPS en el 443. Consulta <a href="/es/docs/producao">Producción y copias de seguridad</a>.</p>

<h2>Para una organización</h2>
<p>Los grupos, el SSO, el segundo factor y las carpetas restringidas son opcionales y piden algunos ajustes más (<code>LUMI_SECRET_KEY</code>, <code>lumi-server org create</code>, el callback del proveedor). Con Compose, <a href="/es/docs/configuracao">agrega cada variable al servicio <code>server</code></a>. El paso a paso, en portugués, está en <a href="https://github.com/ViniZap4/lumi/blob/main/deploy/ORGANIZACAO.md" rel="noopener"><code>deploy/ORGANIZACAO.md</code></a>. Consulta también <a href="/es/docs/empresas">Organizaciones y acceso</a>.</p>

<h2>Sin Docker</h2>
<pre>cd server
make libyrs                 <span class="c"># compila yrs (necesita Rust)</span>
docker compose up -d postgres
make migrate && make run    <span class="c"># http://localhost:8080</span></pre>
<p>Requisitos: Go 1.26 y Rust estable. Salud: <code>GET /healthz</code> y <code>GET /readyz</code> (este también prueba la base de datos).</p>
