<h1 id="doc-title" tabindex="-1">Webhooks</h1>
<p class="lede">Un webhook avisa a otro sistema cuando algo cambia en un libro. De lumi solo salen ids: nunca una ruta, un título ni texto. Quien lo recibe usa la <a href="/es/docs/api">API</a>, con su propia credencial, para leer el resto.</p>

<h2>Activarlos</h2>
<ol>
  <li>Quien aloja el servidor define <code>LUMI_WEBHOOKS_ENABLED=true</code> y una <code>LUMI_SECRET_KEY</code>. Vienen desactivados. Con Compose, <a href="/es/docs/configuracao">agrega las dos al servicio <code>server</code></a>.</li>
  <li>En la web, un admin del libro abre Book settings → <strong>Integrations</strong> (integraciones) y presiona <kbd>a</kbd>.</li>
  <li>Escribe una dirección https y los eventos. lumi envía una prueba, y el destino debe responder con el desafío recibido.</li>
  <li>Guarda el secreto (<code>whsec_…</code>): se muestra una sola vez.</li>
</ol>
<p>Cada libro acepta hasta 10 webhooks. Las direcciones en una red privada solo pasan si el operador las incluye en <code>LUMI_WEBHOOK_ALLOW</code>.</p>

<h2>Qué llega</h2>
<pre>&#123;"id": "evt_…", "type": "issue.changed", "version": 1,
 "book": "…", "sub_seq": 1842, "occurred_at": "2026-12-17T21:04:05Z",
 "actor": "…", "origin": "user",
 "data": &#123;"note_id": "lan-12", "kind": "issue", "key": "LAN-12", "fields": ["status"]&#125;&#125;</pre>
<ul>
  <li>Eventos: <code>note.created</code>, <code>note.updated</code>, <code>note.moved</code>, <code>note.deleted</code>, <code>issue.changed</code>, <code>comment.added</code>, <code>file.put</code>, <code>changeset.applied</code> y otros. Ignora los tipos y campos que no conozcas.</li>
  <li>Las carpetas restringidas nunca entran, ni siquiera como id.</li>
  <li>Los tokens de agente no crean webhooks.</li>
</ul>

<h2>Verificar la firma</h2>
<p>La firma sigue el estándar Standard Webhooks: los encabezados <code>webhook-id</code>, <code>webhook-timestamp</code> y <code>webhook-signature</code>, con HMAC-SHA256. Rechaza horas con más de 5 minutos de diferencia y descarta un <code>webhook-id</code> repetido. Al cambiar el secreto, los dos valen por un tiempo (24 h, si no lo cambias).</p>

<h2>Fallas</h2>
<ul>
  <li>La entrega ocurre al menos una vez: espera repeticiones.</li>
  <li>Si el destino falla, lumi vuelve a intentarlo con intervalos crecientes durante 3 días como máximo. Después la entrega queda guardada 14 días, y puedes enviarla otra vez.</li>
  <li>Un destino que falla durante 5 días se desactiva. Responder <code>410</code> termina el webhook.</li>
</ul>

<h2>¿Prefieres consultar?</h2>
<p><code>GET /api/vaults/:vault/events?after=N</code> devuelve los mismos eventos en orden. Activa el registro del libro en la misma pantalla de integraciones. Los eventos se guardan 30 días, si el operador no lo cambia. La guía completa es <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</p>
