<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import OpsFlow from '../../../diagrams/OpsFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Operaciones (lumi-ops/1)</h1>
<p class="lede">Todo lo que cambia una nota de forma estructurada (mover una tarjeta, marcar una tarea, crear un sprint, unir dos nodos) es una <strong>operación</strong> de un registro único. Cada una tiene un planificador puro que devuelve ediciones mínimas y el inverso exacto.</p>

<Figure caption="De la solicitud al deshacer: el mismo planificador sirve al cliente en vivo y al ejecutor del servidor.">
  <OpsFlow />
</Figure>

<h2>El registro</h2>
<ul>
  <li><code>ops/registry.json</code> en <code>lumi-spec</code>, versión 1.6.0: <strong>64 operaciones</strong>, 52 de escritura y 12 de lectura.</li>
  <li>Cada una declara permisos, si es destructiva, si es idempotente, el alcance (nota, varias, libro) y los argumentos en JSON Schema.</li>
  <li>De ahí se generan las herramientas MCP, los verbos de la CLI, los comandos de la paleta y los tipos de TypeScript y Swift.</li>
  <li>Familias: lectura, fechas, notas, enlaces, tareas, tarjetas, columnas, tableros, proyectos y sprints, canvas, esquema (mapa mental) y plantillas.</li>
</ul>

<h2>Planificadores</h2>
<pre>plan(text, args, ctx) → &#123; edits, inverse, result &#125;</pre>
<ul>
  <li>Puros y deterministas: la fecha y la semilla de ids vienen del <code>ctx</code>. Implementados en Go, TypeScript y Swift, sujetos a los mismos vectores.</li>
  <li>Ediciones en UTF-16, ordenadas, disjuntas y mínimas, sin partir nunca un par sustituto.</li>
  <li>Direcciones por contenido: una tarjeta es <code>&#123;lane, h, i&#125;</code> (hash FNV-1a de las líneas) o un <code>^id</code>. Si el objetivo cambió, la respuesta es <code>409 stale_address</code> con la dirección nueva; no se adivina nada.</li>
  <li>Presupuesto: ≤ 1 ms en un tablero de 500 tarjetas, ≤ 3 ms en un canvas de 1.000 nodos.</li>
</ul>

<h2>El ejecutor</h2>
<p><code>POST /api/vaults/:vault/ops</code> recibe hasta 100 operaciones:</p>
<ol>
  <li>Valida cada una contra el esquema; con un error, no se aplica nada.</li>
  <li>Verifica los permisos: rol ∩ alcance del token ∩ techo de IA. Espejo: <code>403 mirror_read_only</code>. Epoch equivocado: <code>409 lineage_changed</code>.</li>
  <li>Agrupa por nota, bloquea la sala y aplica todas las ediciones de una nota en una transacción de yrs.</li>
  <li>Persiste, retransmite a los clientes en vivo y lo refleja en el disco como cualquier edición.</li>
  <li>Responde con el <code>changeset_id</code>; entre notas distintas puede haber éxito parcial (<code>207</code>).</li>
</ol>

<h2>Changesets y deshacer</h2>
<ul>
  <li>Toda escritura sin sesión en vivo se convierte en un changeset con el inverso guardado por 30 días.</li>
  <li><code>POST /api/changesets/:id/revert</code> aplica el inverso después de verificar que el texto no divergió. La reversión también es un changeset (origen <code>…:revert</code>).</li>
  <li>El origen viene de la credencial, nunca del cuerpo: <code>op:web</code>, <code>op:tui</code>, <code>op:apple</code>, <code>op:cli</code>, o <code>ai:mcp</code>, <code>ai:mac</code>…</li>
  <li>Idempotencia: la misma <code>idempotency_key</code> con el mismo cuerpo repite la respuesta guardada (24 h), con los mismos ids generados.</li>
  <li>En el cliente en vivo, la operación corre en una transacción con origen <code>lumi:op</code>: una operación, un paso de deshacer.</li>
</ul>
