<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Proyectos y tareas</h1>
<p class="lede">Un proyecto es una carpeta de notas comunes. lumi lee el frontmatter y los tableros y calcula el resto (progreso, velocidad, salud) sin grabar nunca números en el disco.</p>

<h2>En el disco</h2>
<pre>Lançamento/
  project.md               <span class="c">lumi: project · key · status · owner · cadence · workflow</span>
  backlog.md               <span class="c">tablero: Ideias | Pronto | Refinar</span>
  sprints/2026-S49.md      <span class="c">tablero · lumi: sprint · start · end · goal · capacity</span>
  milestones/v1.md         <span class="c">lumi: milestone · due · status</span>
  epicos/Editor offline.md <span class="c">lumi: epic · milestone · start · target · color</span>
  notas/LAN-12 Anúncio.md  <span class="c">lumi: issue · status · assignee · est · due · priority</span></pre>
<ul>
  <li>Los sprints se llaman <code>AAAA-S&lt;semana ISO&gt;</code> y duran el <code>cadence</code> (por defecto <code>2w</code>). Las columnas vienen del <code>workflow</code>, o <code>A fazer | Fazendo | Revisão | Feito</code>.</li>
  <li>En un tablero de proyecto, cada tarjeta es una issue; mover la tarjeta cambia el estado de la issue.</li>
  <li>Velocidad: el promedio de lo entregado en los últimos 3 sprints cerrados. Salud: on track, at risk o behind (al día, en riesgo o atrasado).</li>
</ul>

<h2>La vista de proyecto</h2>
<p>Abrir <code>project.md</code> muestra seis pestañas en el propio panel, sin modal: <strong>Project · Backlog · Sprint · Roadmap · Issues · Reports</strong> (proyecto, backlog, sprint, roadmap, issues, informes). <kbd>1</kbd>…<kbd>6</kbd> eligen la pestaña; <kbd>]</kbd> <kbd>v</kbd> y <kbd>[</kbd> <kbd>v</kbd> pasan de una a otra.</p>
<KeyTable rows={[
  ['Space P p', 'Project (proyecto)'],
  ['Space P b · P l', 'Backlog · planificar el sprint'],
  ['Space P s', 'Sprint'],
  ['Space P r', 'Roadmap'],
  ['Space P i', 'Issues'],
  ['Space P g', 'Reports (informes)'],
  ['Space P o …', 'la misma pestaña en una división vertical'],
  ['Space n p / s / m / e / i', 'nuevo proyecto / sprint / hito / épica / issue'],
]} />
<p>Comandos: <code>:projeto</code>, <code>:backlog</code>, <code>:sprint</code>, <code>:roadmap</code>, <code>:issues</code>, <code>:relatorios</code>. En el Backlog, <kbd>V</kbd> selecciona y <kbd>p</kbd>/<kbd>P</kbd> planifican en el sprint activo/siguiente. La terminal todavía no tiene la vista de proyecto; tiene <code>lumi project status</code>, <code>lumi roadmap</code> y <code>lumi issue list</code>.</p>

<h2>Estado de las tareas</h2>
<p>Además de <code>[ ]</code> y <code>[x]</code>, cada libro tiene un registro de estados (Book settings → Tasks, ajustes del libro → tareas). Hacer clic en el marcador avanza en el ciclo; <kbd>g</kbd> <kbd>S</kbd>, clic derecho o una pulsación larga abren el selector.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Marcador</th><th>Nombre</th><th>Tipo</th></tr></thead>
  <tbody>
    <tr><td><code>[ ]</code></td><td>To do (por hacer)</td><td>abierta</td></tr>
    <tr><td><code>[x]</code></td><td>Done (hecha)</td><td>hecha</td></tr>
    <tr><td><code>[/]</code></td><td>In progress (en curso)</td><td>abierta</td></tr>
    <tr><td><code>[-]</code></td><td>Cancelled (cancelada)</td><td>cuenta como hecha, tachada</td></tr>
    <tr><td><code>[&gt;]</code> · <code>[&lt;]</code></td><td>Deferred · Scheduled (pospuesta · programada)</td><td>abierta</td></tr>
    <tr><td><code>[!]</code> · <code>[?]</code></td><td>Important · Question (importante · duda)</td><td>abierta</td></tr>
    <tr><td><code>[*] ["] [i] [b] [I] [p] [c] [l]</code></td><td class="wrap">Highlight, Quote, Info, Bookmark, Idea, Pros, Cons, Location (destacado, cita, info, marcador, idea, a favor, en contra, lugar)</td><td class="wrap">no es una tarea: se convierte en un marcador sin casilla</td></tr>
  </tbody>
</table></div>
<p><strong>Marcadores compuestos</strong> (extensión de lumi): un modificador después del estado, <code>!</code> importante, <code>?</code> duda, <code>*</code> destacado. Ej.: <code>- [x!]</code>, <code>- [/?]</code>. <kbd>x</kbd> alterna entre abierta y hecha manteniendo el modificador. Obsidian los muestra como texto.</p>
