<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import AiFlow from '../../../diagrams/AiFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">IA que pide permiso</h1>
<p class="lede">lumi funciona por completo sin IA. Cuando la activas, un agente entra como una presencia más, con credencial propia, límites que calcula el servidor y una persona en medio de todo lo que es destructivo.</p>

<Figure caption="Lo que un agente puede hacer es la intersección de tres cosas, menos un piso fijo. Lo riesgoso espera a una persona.">
  <AiFlow />
</Figure>

<h2>Dónde corre la IA</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Runtime</th><th>Qué es</th><th>Estado</th></tr></thead>
  <tbody>
    <tr><td>R1 · <code>lumi mcp</code></td><td class="wrap">tu Claude Code habla con lumi por MCP (stdio) y por la CLI. lumi nunca toca una clave de modelo.</td><td>listo</td></tr>
    <tr><td>R2 · Mac</td><td class="wrap">en la app: Apple Intelligence en el dispositivo, tu clave de Anthropic u Ollama local. Desactivado por defecto.</td><td>listo</td></tr>
    <tr><td>R3 · terminal</td><td class="wrap"><code>lumi ai</code> con tu clave u Ollama.</td><td>listo</td></tr>
    <tr><td>R4 · servidor</td><td class="wrap">un agente en el servidor, opcional, con la clave del admin.</td><td><span class="pill soon">todavía no</span></td></tr>
  </tbody>
</table></div>

<h2>Tokens de agente</h2>
<ul>
  <li><code>lpk_</code> + 43 caracteres, se muestra una sola vez; el servidor guarda solo el hash. Se crea solo desde una sesión tuya, en Settings → AI and agents (Ajustes → IA y agentes).</li>
  <li>Cada token tiene runtime, proveedor, libros (o todos) y alcance: <code>read ⊂ write ⊂ destructive</code>. Dura 90 días por defecto (como máximo 365); hasta 20 activos.</li>
  <li>Cada llamada lleva <code>Authorization: Bearer lpk_…</code> y <code>Lumi-Agent-Run</code>, un id de ejecución que crea el harness, nunca el modelo.</li>
  <li>Los tokens de agente no abren WebSocket, feed, federación ni admin.</li>
</ul>

<h2>Política por libro y consentimiento</h2>
<ul>
  <li><code>ai_policy</code>: <code>off</code>, <code>read</code> o <code>allowed</code>. Sin configurar, un libro personal es <code>allowed</code> y un libro compartido o federado es <code>off</code>.</li>
  <li>Antes de enviar texto a un proveedor, lumi pregunta: “Use AI in this book?” (¿Usar IA en este libro?) — <em>Always in this book</em> (siempre en este libro), <em>Just this once</em> (solo esta vez, 1 h) o <em>No</em>. Las respuestas quedan en un registro que puedes exportar y borrar.</li>
  <li>Piso fijo, nunca habilitado para agentes: miembros, roles, invitaciones, <code>vault.manage</code>, borrar el libro, federar, exportar, auditoría, admin, tokens, política y aprobaciones.</li>
</ul>

<h2>Confirmación humana</h2>
<ol>
  <li>Una escritura destructiva, o de una ejecución <strong>contaminada</strong> (que leyó un libro compartido o contenido externo), recibe <code>409 needs_confirmation</code>. La solicitud vale 120 s.</li>
  <li>Tus apps muestran “Approve” / “Decline” (aprobar / rechazar). Aprobar es solo con clic: <kbd>Enter</kbd> nunca aprueba, y en la Mac el botón solo se habilita después de 0,8 s. En la terminal, <code>lumi ai approve</code> exige una terminal de verdad.</li>
  <li>El agente reenvía la misma solicitud con el <code>confirm_token</code> de un solo uso.</li>
</ol>
<p>Cada escritura de un agente es un changeset con origen <code>ai:&lt;runtime&gt;</code> y un “Undo AI change” (deshacer el cambio de la IA); la actividad aparece en <kbd>g</kbd> <kbd>s</kbd>. Límite: 60 escrituras por minuto por token.</p>

<h2>En el editor (Mac)</h2>
<p><kbd>g</kbd> <kbd>a</kbd> + movimiento (por ejemplo <code>gaiw</code>) resume, reescribe, traduce, continúa, explica o corrige el fragmento, y muestra la propuesta como un diff que aceptas completo, por fragmento, o rechazas. <kbd>g</kbd> <kbd>A</kbd> o <kbd>Space</kbd> <kbd>a</kbd> <kbd>a</kbd> abre la conversación. Los libros sellados, cuando existan, solo aceptarán IA en el dispositivo.</p>
