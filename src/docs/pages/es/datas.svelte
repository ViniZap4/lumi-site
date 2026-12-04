<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Fechas, agenda y calendario</h1>
<p class="lede">Las fechas viven en el texto: tokens en tareas, tarjetas y nodos de canvas, o claves en el frontmatter. Un único lector de fechas alimenta tareas, tableros, agenda, calendario, recordatorios y el feed ICS. Las horas son “flotantes” (sin zona horaria); el servidor usa la zona horaria del libro, por defecto <code>America/Sao_Paulo</code>.</p>

<h2>Tokens que lumi lee</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Campo</th><th>Emoji (Obsidian Tasks)</th><th>Alternativas</th></tr></thead>
  <tbody>
    <tr><td>vencimiento</td><td><code>📅 2026-12-10</code></td><td class="wrap"><code>[due:: 2026-12-10]</code>, en Kanban <code>@&#123;2026-12-10&#125;</code></td></tr>
    <tr><td>programada</td><td><code>⏳ 2026-12-08</code></td><td class="wrap"><code>[scheduled:: …]</code></td></tr>
    <tr><td>inicio</td><td><code>🛫 2026-12-01</code></td><td class="wrap"><code>[start:: …]</code></td></tr>
    <tr><td>creada</td><td><code>➕ 2026-11-20</code></td><td class="wrap"><code>[created:: …]</code></td></tr>
    <tr><td>hecha</td><td><code>✅ 2026-11-30</code></td><td class="wrap"><code>[done:: …]</code></td></tr>
    <tr><td>cancelada</td><td><code>❌ 2026-11-29</code></td><td class="wrap"><code>[cancelled:: …]</code></td></tr>
    <tr><td>repetir</td><td><code>🔁 every week</code></td><td class="wrap">—</td></tr>
    <tr><td>hora</td><td>—</td><td class="wrap">en Kanban <code>@@&#123;14:00&#125;</code>; <code>[due:: 2026-12-10 14:00]</code></td></tr>
    <tr><td>recordatorio</td><td>—</td><td class="wrap"><code>(@2026-12-10 09:00)</code>, <code>[remind:: …]</code>; sin hora, se dispara a las 09:00</td></tr>
  </tbody>
</table></div>
<p>La fecha tiene que ser un día real escrito como <code>AAAA-MM-DD</code>. Los tokens dentro de <code>`código`</code> se ignoran. Un token ya escrito conserva la forma en que se escribió; lo que lumi escribe sigue una forma canónica según el contexto.</p>

<h2>Repetición</h2>
<pre>🔁 every day | week | month | year
🔁 every 2 weeks
🔁 every weekday
🔁 every monday, friday
🔁 every week when done</pre>
<p>Completar un elemento que se repite inserta la siguiente ocurrencia encima de él en el mismo paso (un solo deshacer revierte ambos) y estampa <code>✅ hoy</code> en el completado. Los meses cortos ajustan el día (31/1 → 28 o 29/2).</p>

<h2>Notas diarias</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>h</kbd> (o <kbd>Space</kbd> <kbd>n</kbd> <kbd>d</kbd>, o <code>:hoje</code>) abre la nota de hoy y la crea a partir de la plantilla si falta. Valores por defecto: carpeta <code>Diário</code>, formato <code>YYYY-MM-DD</code>, sin plantilla; una <code>/</code> en el formato crea subcarpetas.</p>

<h2>Agenda y calendario</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>a</kbd> abre la <strong>Agenda</strong> (vencidas, hoy, en curso, mañana, próximos 7 días, más adelante, sin fecha) y <kbd>Space</kbd> <kbd>d</kbd> <kbd>c</kbd> el <strong>Calendario</strong>, siempre en el panel actual. <code>:vagenda</code> y <code>:vcalendario</code> los abren al lado.</p>
<KeyTable caption="Calendario" rows={[
  ['h / l', 'día anterior / siguiente'],
  ['j / k', 'semana (mes) u hora (semana y día)'],
  ['H / L', 'página'],
  ['t', 'hoy'],
  ['m / w / d', 'mes / semana / día'],
  ['Enter / o', 'abrir / abrir al lado'],
  ['a', 'agregar'],
  ['x', 'completar'],
  ['> / <', 'reprogramar ±1 día'],
  ['+ / -', '±15 min', 'aquí - no abre el explorador'],
  ['b', 'todos los libros'],
  ['u / .', 'deshacer / repetir'],
]} />

<h2>Suscribirse por ICS</h2>
<p>Un token <code>lpc_</code> da un feed de calendario de solo lectura para cualquier app que acepte ICS (con la forma <code>webcal://</code>).</p>
<pre>lumi calendar token create --book Equipo --name celular
<span class="c"># → https://tu-servidor.example/api/calendars/lpc_….ics  (se muestra una sola vez)</span>
lumi calendar token list
lumi calendar token revoke &lt;id&gt;     <span class="c"># efecto inmediato</span></pre>
<ul>
  <li>Solo títulos: nada de cuerpo, etiquetas ni rutas. Los elementos hechos aparecen con <code>✓</code>.</li>
  <li>Las repeticiones se convierten en <code>RRULE</code> y los recordatorios en <code>VALARM</code>; los eventos con hora duran 1 h.</li>
  <li>Ventana: de 90 días atrás a 365 días adelante. Hasta 20 tokens por persona, 50 libros por token.</li>
  <li>No importa <code>.ics</code> ni sincroniza en ambos sentidos.</li>
</ul>

<h2>Desde la terminal</h2>
<pre>lumi agenda [--days N] [--watch]
lumi remind list
lumi daily
lumi date set equipe/pauta prazo amanhã     <span class="c"># valores: hoje, ontem, ±Nd, DD/MM[/AAAA], nenhum</span></pre>
