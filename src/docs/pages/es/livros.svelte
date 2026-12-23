<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Libros y cuentas</h1>
<p class="lede">Un <strong>libro</strong> es una carpeta portátil de notas. En el código y en la API se llama <code>vault</code>; en la interfaz, libro. Un libro es <strong>local</strong> (solo en tu equipo) o está <strong>vinculado</strong> a una cuenta en un servidor.</p>

<Figure caption="Las cuentas son servidor + usuario; cada libro vinculado apunta a exactamente una cuenta.">
  <BooksModel />
</Figure>

<h2>Cuentas</h2>
<ul>
  <li>Una cuenta es el par <code>(server_url, username)</code>. Puedes tener varias, incluso dos en el mismo servidor. No existe una identidad central.</li>
  <li>La URL se normaliza: minúsculas, sin puerto por defecto, sin barra al final. <code>http</code> solo para localhost, IP privadas y <code>*.local</code>.</li>
  <li>En la Mac, la app y la terminal leen las mismas cuentas en <code>~/.config/lumi/accounts.yaml</code>, que no guarda secretos. Las sesiones quedan en el Llavero (app) y en <code>tokens.yaml</code> con permisos 0600 (terminal).</li>
</ul>

<h3>Cambiar de cuenta</h3>
<ul>
  <li><strong>Web:</strong> <kbd>Space</kbd> <kbd>u</kbd>, o el nombre de la cuenta en la barra superior. La lista viene agrupada por servidor, con el cursor en la cuenta que usabas antes: <kbd>Enter</kbd> cambia, y <kbd>x</kbd> pregunta antes de cerrar la sesión.</li>
  <li><strong>Terminal:</strong> <kbd>g</kbd> <kbd>a</kbd> abre cuentas y servidores.</li>
  <li>Cambiar no cierra la otra sesión. Home (el inicio) sigue mostrando los libros de todas las cuentas.</li>
  <li>Si quien aloja <a href="/es/docs/servidor">fijó la dirección del servidor</a>, la web no pide ninguna dirección y solo acepta cuentas de ese servidor.</li>
</ul>

<h3>Enlace de dispositivo (app ⇄ terminal)</h3>
<ol>
  <li>Quien lo pide genera un secreto solo en memoria y deja una solicitud en <code>~/.config/lumi/link/</code>.</li>
  <li>Quien tiene la sesión ve la solicitud. La app <strong>siempre pregunta</strong>: “lumi in Terminal wants to sign in as alice on …” (lumi en la Terminal quiere entrar como alice en …).</li>
  <li>Una vez aprobada, sale un código de un solo uso válido por 120 s; quien la pidió cambia el código por su propia sesión, que se puede revocar por separado.</li>
</ol>
<p>Cerrar sesión tiene tres niveles: “Sign out of this app” (solo esta app), “Sign out on this Mac” (cierra las sesiones del equipo) y “Remove account” (quitar la cuenta).</p>

<h2>Libros</h2>
<p>La lista de libros del equipo está en <code>~/.config/lumi/books.yaml</code>, escrita byte por byte igual por la app y por la terminal. La web guarda el mismo modelo en IndexedDB, solo con libros vinculados.</p>
<ul>
  <li><strong>Local</strong>: una carpeta. Siempre “Not linked” (no vinculado).</li>
  <li><strong>Vinculado</strong>: apunta a un servidor, una cuenta y un <code>vault_id</code>. Un mismo libro federado en dos servidores aparece una sola vez, vinculado al servidor de origen.</li>
  <li>Renombrar un libro vinculado lo renombra para todos (necesita el permiso <code>vault.manage</code>).</li>
  <li><kbd>g</kbd> <kbd>b</kbd> abre el nivel de libros (cuentas → libros); <kbd>[</kbd> y <kbd>]</kbd> pasan de un libro a otro; <kbd>g</kbd> <kbd>1</kbd>…<kbd>9</kbd> van directo.</li>
</ul>

<h3>Subir una carpeta a un servidor</h3>
<pre>lumi books link ~/notas --server https://tu-servidor.example --create --dry-run
lumi books link ~/notas --server https://tu-servidor.example --create
lumi books link ~/notas --server https://tu-servidor.example --into equipo</pre>
<p><code>--create</code> crea un libro en el servidor; <code>--into</code> fusiona la carpeta con uno que ya existe. La terminal muestra qué sale del equipo y pregunta por cada conflicto antes de enviar. Si se detiene a la mitad, <code>--resume</code> continúa.</p>

<h3>Configuración del libro</h3>
<p>En la web, <kbd>Space</kbd> <kbd>b</kbd> abre la configuración del libro; el equipo, las cuentas y los libros están en la misma pantalla, con un buscador.</p>

<h2>Estado de sincronización</h2>
<p>Cada libro muestra una sola señal. Cuando todo está bien, no hay ningún texto.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Estado</th><th>Cuándo</th><th>Señal</th></tr></thead>
  <tbody>
    <tr><td>Not linked (no vinculado)</td><td class="wrap">libro local</td><td class="wrap">ícono de carpeta</td></tr>
    <tr><td>Sign-in needed (hay que iniciar sesión)</td><td class="wrap">sin sesión, 401 o sesión cerrada</td><td class="wrap">punto ámbar + “sign in”</td></tr>
    <tr><td>Error</td><td class="wrap">tres fallas seguidas que no son de red</td><td class="wrap">punto rojo + “error”</td></tr>
    <tr><td>Offline (sin conexión)</td><td class="wrap">sin red o feed desconectado</td><td class="wrap">punto hueco + “offline · pending N”</td></tr>
    <tr><td>Syncing (sincronizando)</td><td class="wrap">alcanzando al servidor o con ediciones por confirmar</td><td class="wrap">punto que respira mientras hay bytes en tránsito (10 s como máximo)</td></tr>
    <tr><td>Read-only (solo lectura)</td><td class="wrap">al día, sin permiso para editar</td><td class="wrap">candado</td></tr>
    <tr><td>Up to date (actualizado)</td><td class="wrap">al día, nada pendiente</td><td class="wrap">punto tranquilo, sin texto</td></tr>
  </tbody>
</table></div>
<p>Un cambio de otra persona hace que la señal emita un anillo; cuando se guarda tu réplica local, “exhala” una vez. Más de un pulso en 4 s se convierte en uno solo. <kbd>g</kbd> <kbd>s</kbd> abre los detalles: servidor, cuenta, rol, últimos errores y la actividad de agentes.</p>

<h2>Cómo se mantienen al día los clientes</h2>
<ul>
  <li>Cada cuenta abre un feed SSE, <code>GET /api/events</code>, con eventos como <code>vault.head</code>, <code>vault.revoked</code> y <code>session.ended</code>, y un ping cada 25 s.</li>
  <li>Cuando el <code>seq</code> de un libro avanza, el cliente pide <code>GET /api/vaults/:id/changes?after=N</code>. Una respuesta <code>410 resync_required</code> obliga a rehacer la lista completa.</li>
  <li>Al conectarse, el cliente siempre concilia a partir del evento <code>hello</code>: nadie depende de no perder nunca un evento.</li>
</ul>
