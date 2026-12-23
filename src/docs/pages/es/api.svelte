<h1 id="doc-title" tabindex="-1">API</h1>
<p class="lede">Un resumen para orientarte. La superficie completa está en <a href="https://github.com/ViniZap4/lumi/blob/main/SPEC.md">SPEC.md</a> y el protocolo normativo de los clientes en <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">CRDT-CLIENT-PROTOCOL.md</a>.</p>

<h2>Autenticación</h2>
<ul>
  <li><code>POST /api/auth/login</code> devuelve un token de sesión. REST envía <code>X-Lumi-Token</code> o <code>Authorization: Bearer</code>.</li>
  <li>El <a href="/es/docs/admin">panel</a> decide si el registro es abierto o solo por invitación: <code>GET /api/invites/:token</code> y <code>POST /api/invites/:token/accept</code>.</li>
  <li>10 contraseñas incorrectas bloquean la cuenta; solo quien acierta la contraseña durante el bloqueo recibe <code>423 account_locked</code> con <code>Retry-After</code>.</li>
  <li>Enlaces de dispositivo: <code>POST /api/auth/device-links</code> y <code>/redeem</code> (PKCE). <code>POST /api/auth/logout &#123;"scope":"device"&#125;</code> cierra la sesión en todo el dispositivo.</li>
  <li>Intercambio de token para un backend de confianza: <code>POST /api/auth/exchange</code> (RFC 8693), desactivado por defecto. La sesión es corta, no se renueva y no crea tokens ni alcanza el admin.</li>
</ul>

<h2>Libros y notas</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Ruta</th><th>Para qué</th></tr></thead>
  <tbody>
    <tr><td><code>GET /api/vaults</code></td><td class="wrap">libros de la cuenta</td></tr>
    <tr><td><code>GET /api/vaults/:vault/notes</code></td><td class="wrap">notas del libro</td></tr>
    <tr><td><code>GET …/notes/:id/snapshot</code></td><td class="wrap">texto, estado y epoch (base del diff)</td></tr>
    <tr><td><code>POST …/notes/:id/diff</code></td><td class="wrap">fusión de tres vías con <code>base_state</code></td></tr>
    <tr><td><code>GET …/notes/:id/state-vector</code></td><td class="wrap">sondeo barato de confirmación y linaje</td></tr>
    <tr><td><code>POST …/notes/:id/ws-ticket</code></td><td class="wrap">ticket de WebSocket, <code>&#123;"mode":"edit"|"read"&#125;</code>, 30 s</td></tr>
    <tr><td><code>GET …/changes?after=N</code></td><td class="wrap">lo que cambió desde el seq N; <code>410 resync_required</code></td></tr>
    <tr><td><code>PUT/GET/DELETE …/files/*path</code></td><td class="wrap">adjuntos (hasta <code>LUMI_MAX_FILE_MB</code>)</td></tr>
    <tr><td><code>POST …/ops</code></td><td class="wrap">ejecutor de <a href="/es/docs/operacoes">operaciones</a></td></tr>
    <tr><td><code>POST /api/changesets/:id/revert</code></td><td class="wrap">deshacer un changeset</td></tr>
  </tbody>
</table></div>

<h2>Tiempo real</h2>
<ul>
  <li><strong>WebSocket</strong> <code>…/notes/:id/sync?ticket=…</code>: y-protocols v1 binario, frames de hasta 1 MiB, ping cada 15 s. <code>?token=</code> está obsoleto. Un <code>Origin</code> presente tiene que estar en <code>LUMI_ALLOWED_ORIGINS</code>; sin Origin (apps nativas), vale el ticket.</li>
  <li><strong>SSE</strong> <code>GET /api/events</code>, por cuenta, solo con encabezado: <code>hello</code>, <code>vault.head</code>, <code>vault.access</code>, <code>vault.updated</code>, <code>vault.revoked</code>, <code>session.ended</code>, <code>reconnect</code>, <code>ai.changeset</code>, <code>ai.confirm</code>; ping cada 25 s.</li>
</ul>

<h2>Otros</h2>
<ul>
  <li>Calendario: <code>/api/calendars</code> y el feed público <code>/api/calendars/&lt;lpc_…&gt;.ics</code> (<a href="/es/docs/datas">Fechas</a>).</li>
  <li>Agentes: <code>/api/agent-tokens</code>, <code>/api/ai/confirmations/:id/approve|deny</code> (<a href="/es/docs/ia">IA</a>).</li>
  <li>Eventos de un libro para otros sistemas: <a href="/es/docs/webhooks">webhooks</a> y <code>GET /api/vaults/:vault/events?after=N</code>.</li>
  <li>Íconos de sitios: <code>GET /api/favicons/:host</code>, autenticado, con protección contra SSRF y caché en disco.</li>
  <li>Publicación: <code>GET /api/public/books/:slug</code> y <code>…/notes/:id</code>, anónimos.</li>
  <li>Salud: <code>/healthz</code>, <code>/readyz</code>. Admin: <code>/admin/v1</code> en un listener aparte (<a href="/es/docs/admin">Admin</a>).</li>
  <li>¿Vas a escribir un cliente o conectar un backend? La guía es <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</li>
</ul>
