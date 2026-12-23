<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Proyectos y tareas</h1>
<p class="lede">Los proyectos, issues, ciclos y releases son notas comunes con frontmatter. lumi lee esas notas y calcula el resto (progreso, velocidad, retraso) sin grabar números en el disco.</p>

<h2>En el disco</h2>
<pre>Projetos/Lançamento.md                 <span class="c">lumi: project</span>
Issues/2026/12/LAN-12 Anúncio.md       <span class="c">lumi: issue · key · type · status · projects · parent · cycle · release · due</span>
Ciclos/Ciclo 50.md                     <span class="c">lumi: cycle</span>
Releases/v1.md                         <span class="c">lumi: release</span></pre>
<ul>
  <li>Decide la clave <code>lumi:</code>, no la carpeta. El explorador oculta Issues, Ciclos y Releases por defecto.</li>
  <li>Una issue puede estar en varios proyectos. Los proyectos, el padre, el ciclo y la release son rutas relativas al libro, nunca wikilinks.</li>
  <li>Tipos: <code>epic</code>, <code>feature</code>, <code>task</code>, <code>bug</code>, <code>chore</code>. Estados: <code>backlog</code>, <code>todo</code>, <code>doing</code>, <code>review</code>, <code>done</code>, <code>canceled</code>. El libro puede cambiar las dos listas.</li>
  <li>La clave (<code>LAN-12</code>) nunca cambia ni se reutiliza. Cambiar el título no renombra el archivo.</li>
</ul>

<h3>Libros en el modelo anterior</h3>
<p>Los libros creados antes usan el modelo 1: una carpeta por proyecto, con <code>project.md</code>, <code>backlog.md</code>, sprints e hitos. Siguen funcionando. Para pasar al modelo nuevo, mira antes qué cambia:</p>
<pre>lumi project migrate equipo --dry-run     <span class="c"># qué cambia, sin grabar nada</span>
lumi project migrate equipo --project P   <span class="c"># convierte las issues, un proyecto a la vez</span>
lumi project migrate equipo --finish      <span class="c"># pasa el libro al modelo nuevo</span>
lumi project migrate equipo --revert      <span class="c"># solo en un libro local, hasta por 30 días</span></pre>
<p>En un libro local, sin <code>--project</code>, el segundo comando convierte todos los proyectos. En un libro vinculado a un servidor, pasa un proyecto a la vez; para deshacer, usa <code>lumi undo &lt;id&gt;</code> en cada cambio de la migración (<code>lumi changes equipo</code> muestra los ids).</p>

<h2>La vista de proyecto</h2>
<p>En un libro con el modelo de proyectos v2, abrir un proyecto muestra una barra con seis vistas, en el propio panel, sin modal. Los dígitos cambian al instante, desde cualquier vista; el proyecto abre en Board (tablero). El filtro, la issue del cursor y el panel abierto se mantienen al cambiar de vista.</p>
<KeyTable rows={[
  ['1', 'Board (tablero): una columna por paso del flujo'],
  ['2', 'List (lista): filas agrupadas por estado, plegables'],
  ['3', 'Tree (árbol): la jerarquía de padres, con progreso'],
  ['4', 'Cycle (ciclo): el Backlog junto al ciclo, con capacidad y burndown'],
  ['5', 'Roadmap: releases, ciclos, épicas e issues con fecha en una línea de tiempo'],
  ['6', 'Reports (informes): burndown, velocidad, flujo y recuentos'],
  ['v', 'el selector de vistas, con Overview (vista general) como séptima fila'],
  ['] v / [ v', 'vista siguiente / anterior'],
  ['Esc', 'primero limpia la selección, después cierra el panel'],
]} />
<p>Desde cualquier lugar del libro, <kbd>Space</kbd> <kbd>P</kbd> + una letra abre el proyecto en una vista: <kbd>k</kbd> Board, <kbd>l</kbd> List, <kbd>t</kbd> Tree, <kbd>c</kbd> Cycle, <kbd>r</kbd> Roadmap, <kbd>g</kbd> Reports, <kbd>v</kbd> la vista general, <kbd>p</kbd> el selector de proyectos; <kbd>Space</kbd> <kbd>P</kbd> <kbd>o</kbd> + la letra hace lo mismo en una división vertical. Cambiar de vista actualiza la entrada actual del historial, así que <kbd>Ctrl-o</kbd> / <kbd>Ctrl-i</kbd> vuelven a la vista y al cursor donde estabas. Los libros que siguen en el modelo v1 mantienen <code>Space P p b l s r i g</code> (proyecto, backlog, planificar, sprint, roadmap, issues, informes).</p>

<h3>Teclas en las vistas</h3>
<KeyTable rows={[
  ['a / A', 'nueva issue / sub-issue'],
  ['/', 'filtrar'],
  ['s b · s c · s m', 'solo el backlog · el ciclo actual · las mías', 's o abiertas, s n sin proyecto, s a todas'],
  ['s g / s s', 'agrupar / guardar el filtro por defecto', 'agrupar: solo en List'],
  ['m · t · p', 'estado · tipo · proyectos de la issue'],
  ['c · r', 'ciclo · release de la issue'],
  ['[ c / ] c', 'ciclo anterior / siguiente', 'en Cycle'],
  ['L / H', 'planificar en el ciclo / devolver al backlog', 'en Cycle'],
  ['C · S · X', 'crear · iniciar · cerrar el ciclo', 'en Cycle'],
  ['h l / H L', 'mover las fechas / solo el final', 'en Roadmap; + y - cambian el zoom, t va a hoy'],
  ['h l / t', 'cambiar de gráfico / verlo como tabla', 'en Reports'],
]} />
<p>La línea de captura entiende atajos: <code>!bug Falla al abrir un canvas @ana p1 #sync +Web &gt;LAN-3 ~5</code> define tipo, responsable, prioridad, etiqueta, proyecto, padre y estimación. Cerrar un ciclo lleva las issues abiertas al ciclo siguiente o al backlog, y un solo deshacer lo devuelve todo.</p>

<h3>Vínculos</h3>
<p>Una issue puede apuntar a un commit, un pull request, un repositorio o cualquier dirección https. Quedan en la sección de vínculos del panel y en el frontmatter. En la terminal: <code>lumi issue link add equipo/LAN-12 https://…</code>. lumi nunca abre la dirección por su cuenta.</p>

<h3>El panel es una ventana</h3>
<p><kbd>Tab</kbd> abre la issue del cursor en un panel lateral y le pasa el foco; <kbd>Tab</kbd> otra vez vuelve al cuerpo con el panel todavía abierto. El panel cuenta como la ventana de su lado: <kbd>Ctrl-w</kbd> <kbd>h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> y <kbd>Ctrl-h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> pasan entre el cuerpo, el panel y el panel vecino, y <kbd>Ctrl-w</kbd> <kbd>z</kbd> pone el panel a pantalla completa. Una tecla que el lado enfocado no conoce se rechaza ahí, nunca pasa al tablero de detrás. <kbd>Enter</kbd> abre la issue a pantalla completa en el panel.</p>
<p>La web, la Mac y la terminal comparten estas teclas.</p>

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

<h2>Propiedades con tipo</h2>
<p>Cada propiedad del frontmatter tiene un tipo, que elige el editor: texto, número, fecha y fecha con hora (con selector de fecha), casilla, lista, etiquetas, selección, selección múltiple, persona (miembros del libro), nota (búsqueda difusa de notas) y estado. El tipo viene de los campos propios de la issue, después del esquema <code>properties:</code> en los ajustes del libro, después de las claves conocidas (<code>tags</code>, <code>due</code>, <code>remind</code>…) y, por último, del propio valor.</p>
<ul>
  <li>Las propiedades quedan cerradas en una línea discreta bajo el título; <kbd>Space</kbd> <kbd>v</kbd> <kbd>p</kbd> abre y cierra la cuadrícula.</li>
  <li>En la cuadrícula: <kbd>j</kbd>/<kbd>k</kbd> recorren, <kbd>Enter</kbd> o <kbd>e</kbd> editan, <kbd>a</kbd> añade una propiedad, <kbd>d</kbd> <kbd>d</kbd> la quita (<kbd>u</kbd> deshace).</li>
  <li>La caja de fecha entiende palabras en portugués e inglés: <code>today</code>, <code>amanhã</code>, <code>+3d</code>, <code>fri</code>, <code>24/12</code>, y <code>tomorrow 14:30</code> para fecha con hora.</li>
  <li>Los enlaces a notas se guardan como rutas relativas al libro, nunca como <code>[[ ]]</code>, así que Obsidian sigue leyendo el archivo.</li>
</ul>

<h2>Tablero vivo</h2>
<p>El tablero lee el flujo de los estados de issue del libro: las columnas son pasos, de izquierda a derecha, y un paso puede apilar hasta cuatro etapas (Revisión sobre Rechazado). Un registro sin pasos es el tablero lineal de siempre.</p>
<ul>
  <li><strong>Nunca atrapar una tarjeta:</strong> las flechas orientan. Un movimiento fuera del flujo pasa, con un aviso.</li>
  <li><strong>El recorrido:</strong> cada issue guarda en el frontmatter un historial corto y limitado de sus etapas, escrito junto con el estado. Un movimiento deshecho en menos de 30 s no deja rastro.</li>
  <li><strong>Progreso y retraso</strong> se calculan de las tareas de la nota, nunca se escriben. Una issue puede seguir sus tareas, solo hacia delante: la primera tarea empezada la lleva a Doing (en curso), todas hechas a Done (hecha), en el mismo paso de deshacer.</li>
  <li><strong>Los comentarios</strong> son callouts en la propia nota (<code>&gt; [!comment] @ana · 2026-12-08 09:10</code>), escritos solo por las operaciones <code>comment.*</code> con el autor de la sesión; un comentario resuelto queda plegado. El rol Commenter comenta sin editar.</li>
</ul>
